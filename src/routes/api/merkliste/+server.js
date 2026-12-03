import { error, json } from '@sveltejs/kit';
import { saveMovie } from '#lib/server/lists.js';

/** Setzt einen Film auf die Merkliste oder nimmt ihn runter (Stern auf den Filmkarten). */
export async function POST({ request, locals }) {
	const user = await locals.getUser();
	if (!user) error(401, 'Bitte zuerst anmelden');

	const body = await request.json().catch(() => null);
	const id = Number(body?.id);
	const title = typeof body?.title === 'string' ? body.title.trim().slice(0, 300) : '';
	if (!Number.isInteger(id) || id <= 0 || !title || typeof body?.on !== 'boolean') {
		error(400, 'Ungültige Angaben');
	}
	const poster = typeof body.poster === 'string' ? body.poster : null;
	const year = typeof body.year === 'string' ? body.year.slice(0, 4) : '';

	const err = await saveMovie(locals.supabase, user.id, { id, title, poster, year }, { on_watchlist: body.on });
	if (err) error(500, err);
	return json({ on: body.on });
}
