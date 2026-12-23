/**
 * Eigene Filmlisten (Tabelle user_movies): gesehen, Merkliste, Bewertung, Top 10.
 */

/** @typedef {{ id: number, title: string, poster: string | null, year: string }} ListMovie */

const COLS = 'movie_id, watched_at, on_watchlist, rating, top_rank';

/**
 * Status eines Films für den User, oder null wenn noch nichts gespeichert ist.
 * @param {App.Locals['supabase']} supabase
 * @param {string} userId
 * @param {number} movieId
 */
export async function movieStatus(supabase, userId, movieId) {
	const { data } = await supabase
		.from('user_movies')
		.select(COLS)
		.eq('user_id', userId)
		.eq('movie_id', movieId)
		.maybeSingle();
	return data;
}

/**
 * Speichert Änderungen an einem Film. Ist er danach weder gesehen noch gemerkt,
 * wird der Eintrag gelöscht. Gibt eine Fehlermeldung zurück oder null.
 * @param {App.Locals['supabase']} supabase
 * @param {string} userId
 * @param {ListMovie} movie
 * @param {{ watched_at?: string | null, on_watchlist?: boolean, rating?: number | null, top_rank?: number | null }} patch
 */
export async function saveMovie(supabase, userId, movie, patch) {
	// Kein Upsert: Postgres prüft die Check-Regeln sonst an der neuen Zeile ohne watched_at.
	const updated = await supabase
		.from('user_movies')
		.update(patch)
		.eq('user_id', userId)
		.eq('movie_id', movie.id)
		.select('watched_at, on_watchlist')
		.maybeSingle();
	const { data, error } = updated.data
		? updated
		: await supabase
				.from('user_movies')
				.insert({
					user_id: userId,
					movie_id: movie.id,
					title: movie.title,
					poster: movie.poster,
					year: movie.year,
					...patch
				})
				.select('watched_at, on_watchlist')
				.single();
	if (error) return `Speichern fehlgeschlagen: ${error.message}`;

	if (data && !data.watched_at && !data.on_watchlist) {
		await supabase.from('user_movies').delete().eq('user_id', userId).eq('movie_id', movie.id);
	}
	return null;
}

/**
 * IDs aller Filme auf der Merkliste (für den Stern auf den Filmkarten).
 * @param {App.Locals['supabase']} supabase
 * @param {string} userId
 * @returns {Promise<number[]>}
 */
export async function watchlistIds(supabase, userId) {
	const { data } = await supabase
		.from('user_movies')
		.select('movie_id')
		.eq('user_id', userId)
		.eq('on_watchlist', true);
	return (data ?? []).map((r) => r.movie_id);
}

/**
 * Markiert einen Film als gesehen, falls er es noch nicht ist (z.B. beim Öffnen von „Anschauen“).
 * @param {App.Locals['supabase']} supabase
 * @param {string} userId
 * @param {ListMovie} movie
 */
export async function markWatched(supabase, userId, movie) {
	const status = await movieStatus(supabase, userId, movie.id);
	if (status?.watched_at) return;
	const err = await saveMovie(supabase, userId, movie, { watched_at: new Date().toISOString() });
	if (err) console.error('Als gesehen markieren fehlgeschlagen:', err);
}

/**
 * Merkliste, Gesehen-Liste und Top 10 des Users für das Profil.
 * @param {App.Locals['supabase']} supabase
 * @param {string} userId
 */
export async function myLists(supabase, userId) {
	const { data } = await supabase
		.from('user_movies')
		.select('movie_id, title, poster, year, watched_at, on_watchlist, rating, top_rank, created_at')
		.eq('user_id', userId);
	const rows = (data ?? []).map((r) => ({
		id: r.movie_id,
		title: r.title,
		poster: r.poster,
		year: r.year ?? '',
		watchedAt: r.watched_at,
		createdAt: r.created_at,
		onWatchlist: r.on_watchlist,
		rating: r.rating,
		topRank: r.top_rank
	}));
	/** @param {string | null} a @param {string | null} b */
	const newest = (a, b) => (b ?? '').localeCompare(a ?? '');
	return {
		watchlist: rows.filter((r) => r.onWatchlist).sort((a, b) => newest(a.createdAt, b.createdAt)),
		watched: rows.filter((r) => r.watchedAt).sort((a, b) => newest(a.watchedAt, b.watchedAt)),
		top: rows.filter((r) => r.topRank).sort((a, b) => (a.topRank ?? 0) - (b.topRank ?? 0))
	};
}

/**
 * Setzt die Top 10 in der übergebenen Reihenfolge. Gibt eine Fehlermeldung zurück oder null.
 * @param {App.Locals['supabase']} supabase
 * @param {number[]} movieIds
 */
export async function setTop10(supabase, movieIds) {
	const { error } = await supabase.rpc('set_top10', { movie_ids: movieIds });
	return error ? `Top 10 speichern fehlgeschlagen: ${error.message}` : null;
}

/**
 * User nach Name oder Username suchen, ohne Suchtext alle mit einer Top 10.
 * @param {App.Locals['supabase']} supabase
 * @param {string} query
 * @returns {Promise<{ username: string, name: string, avatar_url: string | null, top_count: number }[]>}
 */
export async function findUsers(supabase, query) {
	const { data, error } = await supabase.rpc('find_users', { query });
	if (error) throw new Error(`User-Suche fehlgeschlagen: ${error.message}`);
	return data;
}

/**
 * Öffentliches Profil eines Users mit seiner Top 10, oder null wenn es ihn nicht gibt.
 * @param {App.Locals['supabase']} supabase
 * @param {string} username
 */
export async function publicProfile(supabase, username) {
	const [profile, top] = await Promise.all([
		supabase.from('profiles').select('username, name, avatar_url, created_at').eq('username', username).maybeSingle(),
		supabase.rpc('top10_of', { target_username: username })
	]);
	const error = profile.error ?? top.error;
	if (error) throw new Error(`Profil laden fehlgeschlagen: ${error.message}`);
	if (!profile.data) return null;
	return {
		profile: profile.data,
		top: /** @type {any[]} */ (top.data).map((r) => ({
			id: r.movie_id,
			title: r.title,
			poster: r.poster,
			year: r.year ?? '',
			rating: 0
		}))
	};
}
