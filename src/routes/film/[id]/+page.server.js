import { error, fail, redirect } from '@sveltejs/kit';
import { movie } from '#lib/server/tmdb.js';
import { movieStatus, saveMovie } from '#lib/server/lists.js';
import { findFilmId } from '#lib/server/films.js';
import { getCurrentProfile, canWatch } from '#lib/server/session.js';

/**
 * Link zur englischen Version, nur für Friend und Admin. Die Policy der Tabelle prüft die Rolle nochmals.
 * @param {App.Locals} locals @param {string} id
 */
async function englishLink(locals, id) {
	const { data } = await locals.supabase
		.from('stream_sources')
		.select('url_template')
		.eq('name', 'en')
		.maybeSingle();
	return data?.url_template.replace('{id}', id) ?? null;
}

export async function load({ params, locals }) {
	if (!/^\d+$/.test(params.id)) error(404, 'Film nicht gefunden');
	const user = await getCurrentProfile(locals);
	const [m, status, enLink] = await Promise.all([
		movie(params.id),
		user ? movieStatus(locals.supabase, user.id, Number(params.id)) : null,
		canWatch(user?.role) ? englishLink(locals, params.id) : null
	]);
	const gratisLink = m.providers?.free.length ? m.providers.link : null;

	/** Für den Admin-Knopf: derselbe Eintrag, den «Anschauen» abspielt, sonst Formular zum Hinzufügen. */
	let adminLink = null;
	if (user?.role === 'admin') {
		const filmId = await findFilmId(locals.supabase, [m.title, m.originalTitle]);
		adminLink = filmId
			? { label: 'Film bearbeiten', href: `/admin/film/${filmId}?film=${m.id}` }
			: { label: 'Film hinzufügen', href: `/admin/film?${new URLSearchParams({ film: String(m.id), titel: m.title })}` };
	}
	return { movie: m, gratisLink, status, adminLink, enLink };
}

/** @param {{ params: { id: string }, locals: App.Locals }} event */
async function context({ params, locals }) {
	if (!/^\d+$/.test(params.id)) error(404, 'Film nicht gefunden');
	const user = await locals.getUser();
	if (!user) redirect(303, `/login?weiter=/film/${params.id}`);
	const [m, status] = await Promise.all([
		movie(params.id),
		movieStatus(locals.supabase, user.id, Number(params.id))
	]);
	const item = { id: m.id, title: m.title, poster: m.poster, year: m.year };
	return { userId: user.id, item, status };
}

/** @param {string | null} err */
const result = (err) => (err ? fail(500, { message: err }) : { ok: true });

export const actions = {
	gesehen: async (event) => {
		const { userId, item, status } = await context(event);
		const patch = status?.watched_at
			? { watched_at: null, rating: null, top_rank: null }
			: { watched_at: new Date().toISOString() };
		return result(await saveMovie(event.locals.supabase, userId, item, patch));
	},

	merken: async (event) => {
		const { userId, item, status } = await context(event);
		return result(await saveMovie(event.locals.supabase, userId, item, { on_watchlist: !status?.on_watchlist }));
	},

	bewerten: async (event) => {
		const { userId, item, status } = await context(event);
		const sterne = Number((await event.request.formData()).get('sterne'));
		if (!Number.isInteger(sterne) || sterne < 1 || sterne > 5) {
			return fail(400, { message: 'Bitte 1 bis 5 Sterne wählen.' });
		}
		if (!status?.watched_at) return fail(400, { message: 'Bewerten geht nur bei gesehenen Filmen.' });
		const rating = status.rating === sterne ? null : sterne;
		return result(await saveMovie(event.locals.supabase, userId, item, { rating }));
	}
};
