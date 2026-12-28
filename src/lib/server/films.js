/**
 * Tabelle "Filme": Eintrag zu einem TMDB-Film finden sowie Eingaben aus dem Admin-Formular prüfen.
 */

/** @typedef {import('@supabase/supabase-js').SupabaseClient} SupabaseClient */

const TITLE_MAX = 300;
const URL_MAX = 2000;

/** Platzhalter für LIKE entschärfen. @param {string} s */
const escLike = (s) => s.replace(/[\\%_]/g, (c) => `\\${c}`);
/** @param {string} s */
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** @param {(string | null | undefined)[]} titles */
function titleVariants(titles) {
	/** @type {Set<string>} */
	const out = new Set();
	for (const raw of titles) {
		if (!raw) continue;
		const t = raw.trim().replace(/\s*[–—]\s*/g, ' - '); // Gedankenstriche vereinheitlichen
		out.add(t);
		out.add(t.replace(/\s*:\s+/g, ' - ')); // "A: B" -> "A - B"
		out.add(t.replace(/\s+-\s+/g, ': ')); // "A - B" -> "A: B"
	}
	return [...out];
}

/**
 * Sucht den Eintrag zu einem Film über seine Titel. Bei mehreren Treffern gewinnt der älteste.
 * @param {SupabaseClient} supabase
 * @param {(string | null | undefined)[]} titles
 * @returns {Promise<number | null>}
 */
export async function findFilmId(supabase, titles) {
	const variants = titleVariants(titles);

	// 1. Exakter Titel (case-insensitive)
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

	// 2. Wenn nicht ganz übereinstimmt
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

/** @param {string} v */
const isWebUrl = (v) => v.length <= URL_MAX && URL.canParse(v) && /^https?:$/.test(new URL(v).protocol);

/** TMDB-ID aus der Adresse (?film=847), sonst null. @param {URL} url */
export const tmdbParam = (url) => url.searchParams.get('film')?.match(/^[1-9]\d{0,8}$/)?.[0] ?? null;

/**
 * Liest und prüft das Film-Formular. `values` sind die Eingaben, `row` die Zeile für die Datenbank.
 * @param {FormData} form
 */
export function parseFilm(form) {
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
	if (values.tmdb_id && !/^[1-9]\d{0,8}$/.test(values.tmdb_id)) {
		errors.tmdb_id = 'Bitte nur die Zahl eingeben, z.B. 847.';
	}
	for (const name of /** @type {const} */ (['link', 'detail', 'gratis_link'])) {
		if (values[name] && !isWebUrl(values[name])) errors[name] = 'Bitte eine ganze Adresse mit https:// eingeben.';
	}

	return {
		values,
		errors: Object.keys(errors).length ? errors : null,
		// Enthält den bestätigten Titel: Wird er danach nochmals geändert, warnen wir neu.
		confirmed: text('trotzdem') === values.titel,
		row: {
			titel: values.titel,
			tmdb_id: values.tmdb_id ? Number(values.tmdb_id) : null,
			link: values.link || null,
			detail: values.detail || null,
			gratis: values.gratis,
			gratis_link: values.gratis_link || null
		}
	};
}

/**
 * Gibt es den Titel schon? Wichtig, weil «Anschauen» bei gleichem Titel den ältesten Eintrag nimmt.
 * @param {SupabaseClient} supabase
 * @param {string} titel
 * @param {number} [exceptId] dieser Eintrag zählt nicht (beim Bearbeiten)
 */
export async function titleExists(supabase, titel, exceptId = 0) {
	const { data, error } = await supabase
		.from('Filme')
		.select('id')
		.ilike('titel', escLike(titel))
		.neq('id', exceptId)
		.limit(1);
	return { exists: !!data?.length, error };
}
