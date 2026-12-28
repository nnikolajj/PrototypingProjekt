import { fail, redirect } from '@sveltejs/kit';
import { requireAdmin } from '#lib/server/session.js';
import { parseFilm, titleExists, tmdbParam } from '#lib/server/films.js';

export async function load({ locals, url }) {
	await requireAdmin(locals, url.pathname + url.search);
	// Von der Filmseite kommen Titel und TMDB-ID mit
	return { prefill: { titel: url.searchParams.get('titel') ?? '', tmdb_id: tmdbParam(url) ?? '' } };
}

export const actions = {
	default: async ({ request, locals, url }) => {
		await requireAdmin(locals, '/admin/film');
		const { values, errors, confirmed, row } = parseFilm(await request.formData());
		if (errors) return fail(400, { values, errors });

		if (!confirmed) {
			const { exists, error: err } = await titleExists(locals.supabase, values.titel);
			if (err) return fail(500, { values, message: `Titel konnte nicht geprüft werden: ${err.message}` });
			if (exists) return fail(409, { values, duplicate: true });
		}

		const { error: err } = await locals.supabase.from('Filme').insert(row);
		if (err) return fail(500, { values, message: `Speichern fehlgeschlagen: ${err.message}` });

		const tmdbId = tmdbParam(url);
		if (tmdbId) redirect(303, `/film/${tmdbId}`);
		return { success: `«${values.titel}» wurde hinzugefügt.` };
	}
};
