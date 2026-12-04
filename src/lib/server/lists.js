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
