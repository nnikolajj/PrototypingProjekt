import { error, redirect, json } from '@sveltejs/kit';
import { movie } from '#lib/server/tmdb.js';
import { getCurrentProfile, canWatch } from '#lib/server/session.js';
import { markWatched } from '#lib/server/lists.js';

import { extractVoe } from '#lib/server/voe.ts';


const escLike = (s) => s.replace(/[\\%_]/g, (c) => `\\${c}`);
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function titleVariants(titles) {
	const out = new Set();
	for (const raw of titles.filter(Boolean)) {
		const t = raw.trim().replace(/\s*[–—]\s*/g, ' - '); // Gedankenstriche vereinheitlichen
		out.add(t);
		out.add(t.replace(/\s*:\s+/g, ' - ')); // "A: B" -> "A - B"
		out.add(t.replace(/\s+-\s+/g, ': ')); // "A - B" -> "A: B"
	}
	return [...out];
}

async function findFilmId(supabase, titles, tmdbId = null) {
	if (tmdbId) {
		const { data } = await supabase
			.from('Filme')
			.select('id')
			.eq('tmdb_id', tmdbId)
			.order('id')
			.limit(1)
			.maybeSingle();
		if (data) return data.id;
	}

	const variants = titleVariants(titles);

	// 2. Exakter Titel (case-insensitive)
	for (const title of variants) {
		const { data } = await supabase
			.from('Filme')
			.select('id')
			.ilike('titel', escLike(title))
			.order('id')
			.limit(1)
			.maybeSingle();
		if (data) return data.id;
	}

	// 3. Wenn nicht ganz übereinstimmt
	for (const title of variants) {
		const m = title.match(/^(.+?)\s*[-:]\s+(.+)$/);
		if (!m) continue;
		const [, main, sub] = m;
		const { data } = await supabase
			.from('Filme')
			.select('id, titel')
			.ilike('titel', `${escLike(main)}%${escLike(sub)}`)
			.order('id')
			.limit(10);
		const re = new RegExp(`^${escRe(main)}(\\s+\\d{1,2})?\\s*[-:–]\\s+${escRe(sub)}$`, 'i');
		const hit = data?.find((r) => re.test(r.titel));
		if (hit) return hit.id;
	}

	return null;
}

async function findFilmLink(supabase, id) {

	const { data, error } = await supabase
		.from('Filme')
		.select('detail')
		.eq('id', id)
		.maybeSingle();

	return data?.detail ?? null;
	
}

export async function load({ params, locals, url }) {
	if (!/^\d+$/.test(params.id)) error(404, 'Film nicht gefunden');
	const profile = await getCurrentProfile(locals);
	if (!profile) redirect(303, `/login?weiter=${encodeURIComponent(url.pathname + url.search)}`);
	if (!canWatch(profile.role)) redirect(303, `/film/${params.id}`);

	const m = await movie(params.id);
	await markWatched(locals.supabase, profile.id, { id: m.id, title: m.title, poster: m.poster, year: m.year });
	const filmId = await findFilmId(locals.supabase, [m.title, m.originalTitle]);
	const filmLink = await findFilmLink(locals.supabase, filmId)

	let stream = null;
	if (filmLink) {
		try {
		stream = (await extractVoe(filmLink)).url;
		} catch (e) {
		console.error('VOE-Extraktion fehlgeschlagen:', e.message);
		}
	}

  return { movie: m, filmId, stream };
}
