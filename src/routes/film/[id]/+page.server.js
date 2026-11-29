import { error } from '@sveltejs/kit';
import { movie } from '#lib/server/tmdb.js';

export async function load({ params }) {
	if (!/^\d+$/.test(params.id)) error(404, 'Film nicht gefunden');
	const m = await movie(params.id);
	// Gratis, wenn TMDB/JustWatch in der Schweiz einen Gratis-Anbieter (auch mit Werbung) kennt.
	// Der Link führt zur TMDB-Übersicht, von dort zum Anbieter.
	const gratisLink = m.providers?.free.length ? m.providers.link : null;
	return { movie: m, gratisLink };
}
