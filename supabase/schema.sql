-- Bragirium – Datenbankschema für Supabase
-- Einmal im Supabase-Dashboard unter "SQL Editor" ausführen.

-- ─────────────────────────────────────────────────────────────
-- Profile: ein Eintrag pro registriertem User (auth.users)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.profiles (
	id uuid primary key references auth.users (id) on delete cascade,
	username text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
	name text not null check (char_length(name) between 1 and 60),
	avatar_url text,
	created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Profile sind öffentlich lesbar"
	on public.profiles for select
	using (true);

create policy "User bearbeiten nur ihr eigenes Profil"
	on public.profiles for update
	to authenticated
	using ((select auth.uid()) = id)
	with check ((select auth.uid()) = id);

-- Beim Registrieren automatisch ein Profil anlegen (Daten aus signUp-Metadaten)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
	insert into public.profiles (id, username, name)
	values (
		new.id,
		lower(new.raw_user_meta_data ->> 'username'),
		coalesce(new.raw_user_meta_data ->> 'name', new.raw_user_meta_data ->> 'username')
	);
	return new;
end;
$$;

-- Nur der Trigger darf die Funktion ausführen, nicht die API (RPC).
revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
	after insert on auth.users
	for each row execute function public.handle_new_user();

-- ─────────────────────────────────────────────────────────────
-- Profilbilder: öffentlicher Storage-Bucket, jeder User nur in seinem Ordner
-- Pfad: avatars/<user-id>/<datei>
-- ─────────────────────────────────────────────────────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 2097152, array['image/png', 'image/jpeg', 'image/webp', 'image/gif'])
on conflict (id) do nothing;

-- Lesen ist über die öffentliche URL immer möglich; diese Policy braucht die Storage-API
-- zusätzlich zum Ersetzen/Löschen eigener Dateien.
create policy "User sehen eigene Profilbilder"
	on storage.objects for select
	to authenticated
	using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "User laden eigenes Profilbild hoch"
	on storage.objects for insert
	to authenticated
	with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "User ersetzen eigenes Profilbild"
	on storage.objects for update
	to authenticated
	using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "User löschen eigenes Profilbild"
	on storage.objects for delete
	to authenticated
	using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- ─────────────────────────────────────────────────────────────
-- Rollen: user (Standard), friend (darf Filme schauen), admin (vergibt Rollen)
-- ─────────────────────────────────────────────────────────────
alter table public.profiles
	add column if not exists role text not null default 'user'
	check (role in ('user', 'friend', 'admin'));

-- User dürfen nur Name und Profilbild selbst ändern, nie ihre Rolle.
revoke update on public.profiles from anon, authenticated;
grant update (name, avatar_url) on public.profiles to authenticated;

-- Ist der eingeloggte User Admin?
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
	select exists (
		select 1 from public.profiles
		where id = (select auth.uid()) and role = 'admin'
	);
$$;

-- Nur intern (in set_user_role) verwendet, nicht über die API aufrufbar.
revoke execute on function public.is_admin() from public, anon, authenticated;

-- Admin setzt die Rolle eines Users über dessen Username.
create or replace function public.set_user_role(target_username text, new_role text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
	target_id uuid;
begin
	if not public.is_admin() then
		raise exception 'Nur Admins dürfen Rollen ändern' using errcode = '42501';
	end if;
	if new_role not in ('user', 'friend', 'admin') then
		raise exception 'Unbekannte Rolle: %', new_role using errcode = '22023';
	end if;

	select id into target_id from public.profiles where username = lower(trim(target_username));
	if target_id is null then
		raise exception 'Username "%" gibt es nicht', target_username using errcode = 'P0002';
	end if;
	if target_id = (select auth.uid()) then
		raise exception 'Die eigene Rolle kann man nicht ändern' using errcode = '42501';
	end if;

	update public.profiles set role = new_role where id = target_id;
	return new_role;
end;
$$;

revoke execute on function public.set_user_role(text, text) from public, anon;
grant execute on function public.set_user_role(text, text) to authenticated;

-- Den ersten Admin einmalig von Hand setzen (danach geht alles über /admin):
-- update public.profiles set role = 'admin' where username = '<dein-username>';

-- ─────────────────────────────────────────────────────────────
-- Filme: Titelliste (importiert). Die App sucht nur die id über den Titel.
-- ─────────────────────────────────────────────────────────────
alter table public."Filme" add column if not exists id bigint generated always as identity primary key;

-- Lesen nur für angemeldete User und nur die Spalten id + titel
revoke all on public."Filme" from anon, authenticated;
grant select (id, titel, detail) on public."Filme" to authenticated;

alter table public."Filme" enable row level security;
drop policy if exists "Filme lesen (angemeldet)" on public."Filme";
create policy "Filme lesen (Friend/Admin)" on public."Filme"
	for select to authenticated using (
		exists (
			select 1 from public.profiles
			where id = (select auth.uid()) and role in ('friend', 'admin')
		)
	);

-- ─────────────────────────────────────────────────────────────
-- Eigene Filmlisten: gesehen, Merkliste, Bewertung (1–5), Top 10
-- Titel/Poster/Jahr werden mitgespeichert, damit das Profil ohne TMDB auskommt.
-- ─────────────────────────────────────────────────────────────
create table if not exists public.user_movies (
	user_id uuid not null references public.profiles (id) on delete cascade,
	movie_id integer not null check (movie_id > 0),
	title text not null check (char_length(title) between 1 and 300),
	poster text,
	year text,
	watched_at timestamptz,
	on_watchlist boolean not null default false,
	rating smallint check (rating between 1 and 5),
	top_rank smallint check (top_rank between 1 and 10),
	created_at timestamptz not null default now(),
	primary key (user_id, movie_id),
	constraint user_movies_top_rank_key unique (user_id, top_rank) deferrable initially deferred,
	constraint user_movies_rating_needs_watched check (rating is null or watched_at is not null),
	constraint user_movies_top_needs_watched check (top_rank is null or watched_at is not null)
);

alter table public.user_movies enable row level security;

revoke all on public.user_movies from anon;

create policy "User lesen eigene Filmlisten"
	on public.user_movies for select
	to authenticated
	using ((select auth.uid()) = user_id);

create policy "User legen eigene Einträge an"
	on public.user_movies for insert
	to authenticated
	with check ((select auth.uid()) = user_id);

create policy "User ändern eigene Einträge"
	on public.user_movies for update
	to authenticated
	using ((select auth.uid()) = user_id)
	with check ((select auth.uid()) = user_id);

create policy "User löschen eigene Einträge"
	on public.user_movies for delete
	to authenticated
	using ((select auth.uid()) = user_id);

-- Top 10 neu setzen: movie_ids in der gewünschten Reihenfolge (Rang 1 zuerst).
-- Läuft mit den Rechten des Users (RLS gilt), der Unique-Constraint wird erst am Ende geprüft.
create or replace function public.set_top10(movie_ids integer[])
returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
	uid uuid := (select auth.uid());
begin
	if uid is null then
		raise exception 'Nicht angemeldet';
	end if;
	if coalesce(cardinality(movie_ids), 0) > 10 then
		raise exception 'Höchstens 10 Filme';
	end if;
	if cardinality(movie_ids) <> (select count(distinct m) from unnest(movie_ids) m) then
		raise exception 'Filme doppelt in der Liste';
	end if;
	if exists (
		select 1 from unnest(movie_ids) m
		where not exists (
			select 1 from public.user_movies um
			where um.user_id = uid and um.movie_id = m and um.watched_at is not null
		)
	) then
		raise exception 'Nur gesehene Filme können in die Top 10';
	end if;

	update public.user_movies set top_rank = null
	where user_id = uid and top_rank is not null;

	update public.user_movies um set top_rank = t.pos
	from unnest(movie_ids) with ordinality as t(movie_id, pos)
	where um.user_id = uid and um.movie_id = t.movie_id;
end;
$$;

revoke all on function public.set_top10(integer[]) from public, anon;
grant execute on function public.set_top10(integer[]) to authenticated;

-- Top 10 eines anderen Users. Als Funktion statt RLS-Policy: eine Policy würde die ganze Zeile
-- freigeben, also auch Bewertung, Merkliste und "gesehen am".
create or replace function public.top10_of(target_username text)
returns table (rank smallint, movie_id integer, title text, poster text, year text)
language sql
stable
security definer
set search_path = ''
as $$
	select um.top_rank, um.movie_id, um.title, um.poster, um.year
	from public.user_movies um
	join public.profiles p on p.id = um.user_id
	where p.username = lower(target_username) and um.top_rank is not null
	order by um.top_rank;
$$;

revoke execute on function public.top10_of(text) from public, anon;
grant execute on function public.top10_of(text) to authenticated;

-- User nach Name oder Username suchen. Ohne Suchtext: alle mit einer Top 10.
create or replace function public.find_users(query text)
returns table (username text, name text, avatar_url text, top_count bigint)
language sql
stable
security definer
set search_path = ''
as $$
	select p.username, p.name, p.avatar_url, count(um.top_rank)
	from public.profiles p
	left join public.user_movies um on um.user_id = p.id
	where strpos(p.username, lower(trim(query))) > 0 or strpos(lower(p.name), lower(trim(query))) > 0
	group by p.id
	having trim(query) <> '' or count(um.top_rank) > 0
	order by count(um.top_rank) desc, p.username
	limit 24;
$$;

revoke execute on function public.find_users(text) from public, anon;
grant execute on function public.find_users(text) to authenticated;

-- ─────────────────────────────────────────────────────────────
-- Stream-Schlüssel für externe Player (z.B. Jarvis), die sich nicht einloggen können.
-- Kein Zugriff für anon/authenticated: gelesen wird nur serverseitig mit dem service_role-Key.
-- Neuer Schlüssel: insert into public.stream_keys (name) values ('Name') returning key;
-- Sperren:         update public.stream_keys set active = false where name = 'Name';
-- ─────────────────────────────────────────────────────────────
create table if not exists public.stream_keys (
	id uuid primary key default gen_random_uuid(),
	key text not null unique
		default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
	name text not null,
	active boolean not null default true,
	created_at timestamptz not null default now()
);

alter table public.stream_keys enable row level security;

revoke all on public.stream_keys from anon, authenticated;

-- ─────────────────────────────────────────────────────────────
-- Externe Stream-Quellen: Adresse mit {id} für die TMDB-Nummer. Nur Friend/Admin dürfen sie lesen.
-- Eintragen im SQL Editor, nicht hier: Das Repository ist öffentlich.
-- ─────────────────────────────────────────────────────────────
create table if not exists public.stream_sources (
	name text primary key,
	url_template text not null check (url_template like 'https://%{id}%')
);

alter table public.stream_sources enable row level security;

revoke all on public.stream_sources from anon, authenticated;
grant select on public.stream_sources to authenticated;

create policy "Friend/Admin lesen Stream-Quellen"
	on public.stream_sources for select
	to authenticated
	using (exists (select 1 from public.profiles where id = (select auth.uid()) and role in ('friend', 'admin')));

-- ─────────────────────────────────────────────────────────────
-- Meldungen: Probleme, die User über das Formular in der App melden.
-- Schreiben darf jeder angemeldete User im eigenen Namen, lesen und löschen nur Admins.
-- ─────────────────────────────────────────────────────────────
create table if not exists public.feedback (
	id bigint generated always as identity primary key,
	user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
	title text not null check (char_length(trim(title)) between 1 and 100),
	body text not null check (char_length(trim(body)) between 1 and 2000),
	page text check (char_length(page) <= 200 and page ~ '^/([^/\\].*)?$'),
	created_at timestamptz not null default now()
);

create index if not exists feedback_user_created_idx on public.feedback (user_id, created_at);

alter table public.feedback enable row level security;

revoke all on public.feedback from anon, authenticated;
grant select, delete on public.feedback to authenticated;
grant insert (title, body, page) on public.feedback to authenticated;

create policy "User melden im eigenen Namen"
	on public.feedback for insert
	to authenticated
	with check ((select auth.uid()) = user_id);

create policy "Admins lesen Meldungen"
	on public.feedback for select
	to authenticated
	using (exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin'));

create policy "Admins löschen Meldungen"
	on public.feedback for delete
	to authenticated
	using (exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin'));

-- Höchstens 10 Meldungen pro User und Tag
create or replace function public.limit_feedback()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
	if (
		select count(*) from public.feedback
		where user_id = new.user_id and created_at > now() - interval '1 day'
	) >= 10 then
		raise exception 'Höchstens 10 Meldungen pro Tag' using errcode = 'P0001';
	end if;
	return new;
end;
$$;

revoke execute on function public.limit_feedback() from public, anon, authenticated;

create trigger limit_feedback
	before insert on public.feedback
	for each row execute function public.limit_feedback();

-- ─────────────────────────────────────────────────────────────
-- Filme hinzufügen und bearbeiten: nur Admins, über die Formulare unter /admin/film.
-- Die id vergibt die Datenbank. Löschen bleibt über die API gesperrt.
-- ─────────────────────────────────────────────────────────────
grant insert (titel, link, detail, gratis, gratis_link, tmdb_id) on public."Filme" to authenticated;

create policy "Admins fügen Filme hinzu"
	on public."Filme" for insert
	to authenticated
	with check (exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin'));

grant update (titel, link, detail, gratis, gratis_link, tmdb_id) on public."Filme" to authenticated;

create policy "Admins bearbeiten Filme"
	on public."Filme" for update
	to authenticated
	using (exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin'))
	with check (exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin'));

-- Alle Felder eines Films für das Formular. Als Funktion statt Leserecht: Spaltenrechte gelten für
-- alle angemeldeten User, Friends sollen aber weiterhin nur id, titel und detail lesen.
create or replace function public.film_for_admin(film_id bigint)
returns table (id bigint, titel text, link text, detail text, gratis boolean, gratis_link text, tmdb_id bigint)
language sql
stable
security definer
set search_path = ''
as $$
	select f.id, f.titel, f.link, f.detail, f.gratis, f.gratis_link, f.tmdb_id
	from public."Filme" f
	where f.id = film_id and public.is_admin();
$$;

revoke execute on function public.film_for_admin(bigint) from public, anon;
grant execute on function public.film_for_admin(bigint) to authenticated;
