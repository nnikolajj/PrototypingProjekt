import { error, redirect, json } from '@sveltejs/kit';
import { movie } from '#lib/server/tmdb.js';
import { getCurrentProfile, canWatch } from '#lib/server/session.js';

import { extractVoe } from '#lib/server/voe.ts';

/**
 * Sucht den Film in der Tabelle "Filme" über den Titel (Gross-/Kleinschreibung egal)
 * und gibt dessen id zurück, oder null, wenn kein Eintrag passt.
 * @param {import('@supabase/supabase-js').SupabaseClient} supabase
 * @param {string[]} titles Titel in Suchreihenfolge (z.B. deutsch, dann Original)
 */
async function findFilmId(supabase, titles) {
	// Die Tabelle trennt Untertitel oft mit " - " statt ": " (z.B. "Der Herr der Ringe - Die Gefährten")
	const variants = titles.filter(Boolean).flatMap((t) => [t, t.replace(/\s*:\s+/g, ' - ')]);
	for (const title of new Set(variants)) {
		// % und _ sind bei ilike Platzhalter – escapen, damit exakt gesucht wird
		const exact = title.replace(/[\\%_]/g, (c) => `\\${c}`);
		const { data } = await supabase
			.from('Filme')
			.select('id')
			.ilike('titel', exact)
			.order('id')
			.limit(1)
			.maybeSingle();
		if (data) return data.id;
	}
	return null;
}

async function findFilmLink(supabase, id) {

	const { data, error } = await supabase
		.from('Filme')
		.select('detail')
		.eq('id', id)
		.maybeSingle();

	console.log('id:', id, 'data:', data, 'error:', error);

	return data?.detail ?? null;
	
}

export async function load({ params, locals, url }) {
	if (!/^\d+$/.test(params.id)) error(404, 'Film nicht gefunden');
	const profile = await getCurrentProfile(locals);
	if (!profile) redirect(303, `/login?weiter=${encodeURIComponent(url.pathname)}`);
	if (!canWatch(profile.role)) redirect(303, `/film/${params.id}`);

	const m = await movie(params.id);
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
