import { error, redirect, json } from '@sveltejs/kit';
import { movie } from '#lib/server/tmdb.js';
import { getCurrentProfile, canWatch } from '#lib/server/session.js';
import { markWatched } from '#lib/server/lists.js';
import { findFilmId } from '#lib/server/films.js';
import { extractVoe } from '#lib/server/voe.ts';

/** @param {App.Locals['supabase']} supabase @param {number | null} id */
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
		console.error('VOE-Extraktion fehlgeschlagen:', e instanceof Error ? e.message : e);
		}
	}

  return { movie: m, filmId, stream };
}
