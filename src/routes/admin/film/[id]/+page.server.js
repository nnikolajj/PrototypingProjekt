import { error, fail, redirect } from '@sveltejs/kit';
import { requireAdmin } from '#lib/server/session.js';
import { parseFilm, titleExists, tmdbParam } from '#lib/server/films.js';

/** Alle Felder eines Eintrags. @param {App.Locals} locals @param {string} id Spalte id, nicht die TMDB-ID */
async function getFilm(locals, id) {
	if (!/^[1-9]\d{0,14}$/.test(id)) error(404, 'Film nicht gefunden');
	const { data, error: err } = await locals.supabase.rpc('film_for_admin', { film_id: Number(id) }).maybeSingle();
	if (err) error(500, `Film konnte nicht geladen werden: ${err.message}`);
	if (!data) error(404, 'Film nicht gefunden');
	return /** @type {{ id: number, titel: string | null, link: string | null, detail: string | null, gratis: boolean | null, gratis_link: string | null, tmdb_id: number | null }} */ (
		data
	);
}

export async function load({ params, locals, url }) {
	await requireAdmin(locals, url.pathname + url.search);
	const film = await getFilm(locals, params.id);
	return {
		tmdbId: tmdbParam(url),
		film: {
			titel: film.titel ?? '',
			tmdb_id: String(film.tmdb_id ?? ''),
			link: film.link ?? '',
			detail: film.detail ?? '',
			gratis: !!film.gratis,
			gratis_link: film.gratis_link ?? ''
		}
	};
}

export const actions = {
	default: async ({ params, request, locals, url }) => {
		await requireAdmin(locals, `/admin/film/${params.id}`);
		const film = await getFilm(locals, params.id);
		const { values, errors, confirmed, row } = parseFilm(await request.formData());
		if (errors) return fail(400, { values, errors });

		// Nur warnen, wenn der Titel geändert wurde
		if (!confirmed && values.titel.toLowerCase() !== film.titel?.trim().toLowerCase()) {
			const { exists, error: err } = await titleExists(locals.supabase, values.titel, film.id);
			if (err) return fail(500, { values, message: `Titel konnte nicht geprüft werden: ${err.message}` });
			if (exists) return fail(409, { values, duplicate: true });
		}

		const { data, error: err } = await locals.supabase.from('Filme').update(row).eq('id', film.id).select('id');
		if (err || !data.length) {
			return fail(500, { values, message: `Speichern fehlgeschlagen: ${err?.message ?? 'Keine Berechtigung.'}` });
		}

		const tmdbId = tmdbParam(url);
		if (tmdbId) redirect(303, `/film/${tmdbId}`);
		return { values, success: 'Änderungen gespeichert.' };
	}
};
