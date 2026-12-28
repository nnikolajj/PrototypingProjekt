import { fail } from '@sveltejs/kit';
import { requireAdmin } from '#lib/server/session.js';

const TITLE_MAX = 300;
const URL_MAX = 2000;

/** @param {string} v */
const isWebUrl = (v) => v.length <= URL_MAX && URL.canParse(v) && /^https?:$/.test(new URL(v).protocol);

/** Platzhalter für LIKE entschärfen, damit nur der ganze Titel passt. @param {string} s */
const escLike = (s) => s.replace(/[\\%_]/g, (c) => `\\${c}`);

export async function load({ locals }) {
	await requireAdmin(locals, '/admin/film');
}

export const actions = {
	default: async ({ request, locals }) => {
		await requireAdmin(locals, '/admin/film');
		const form = await request.formData();
		/** @param {string} name */
		const text = (name) => String(form.get(name) ?? '').trim();

		const values = {
			titel: text('titel'),
			tmdb_id: text('tmdb_id'),
			link: text('link'),
			detail: text('detail'),
			gratis: form.has('gratis'),
			gratis_link: text('gratis_link')
		};

		/** @type {Record<string, string>} */
		const errors = {};
		if (!values.titel) errors.titel = 'Bitte gib einen Titel ein.';
		else if (values.titel.length > TITLE_MAX) errors.titel = `Der Titel darf höchstens ${TITLE_MAX} Zeichen haben.`;
		if (values.tmdb_id && !/^[1-9]\d{0,8}$/.test(values.tmdb_id)) errors.tmdb_id = 'Bitte nur die Zahl eingeben, z.B. 847.';
		for (const name of /** @type {const} */ (['link', 'detail', 'gratis_link'])) {
			if (values[name] && !isWebUrl(values[name])) errors[name] = 'Bitte eine ganze Adresse mit https:// eingeben.';
		}
		if (Object.keys(errors).length) return fail(400, { values, errors });

		// Die Anschauen-Seite sucht über den Titel und nimmt den ältesten Eintrag, darum vor gleichen Titeln warnen.
		// "trotzdem" enthält den bestätigten Titel: Wird er danach geändert, prüfen wir neu.
		if (text('trotzdem') !== values.titel) {
			const { data, error: err } = await locals.supabase
				.from('Filme')
				.select('id')
				.ilike('titel', escLike(values.titel))
				.limit(1);
			if (err) return fail(500, { values, message: `Titel konnte nicht geprüft werden: ${err.message}` });
			if (data.length) return fail(409, { values, duplicate: true });
		}

		const { error: err } = await locals.supabase.from('Filme').insert({
			titel: values.titel,
			tmdb_id: values.tmdb_id ? Number(values.tmdb_id) : null,
			link: values.link || null,
			detail: values.detail || null,
			gratis: values.gratis,
			gratis_link: values.gratis_link || null
		});
		if (err) return fail(500, { values, message: `Speichern fehlgeschlagen: ${err.message}` });

		return { success: `«${values.titel}» wurde hinzugefügt.` };
	}
};
