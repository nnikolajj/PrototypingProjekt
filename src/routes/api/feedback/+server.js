import { error, json } from '@sveltejs/kit';

/** Speichert eine Meldung aus dem Formular «Problem melden». */
export async function POST({ request, locals }) {
	if (!(await locals.getUser())) error(401, 'Bitte zuerst anmelden.');

	const input = await request.json().catch(() => null);
	const title = typeof input?.title === 'string' ? input.title.trim() : '';
	const body = typeof input?.body === 'string' ? input.body.trim() : '';
	const page = typeof input?.page === 'string' && /^\/([^/\\].*)?$/.test(input.page) ? input.page.slice(0, 200) : null;
	if (!title || title.length > 100) error(400, 'Bitte gib einen Titel ein (höchstens 100 Zeichen).');
	if (!body || body.length > 2000) error(400, 'Bitte beschreibe das Problem (höchstens 2000 Zeichen).');

	const { error: err } = await locals.supabase.from('feedback').insert({ title, body, page });
	if (err?.code === 'P0001') error(429, 'Du hast heute schon 10 Meldungen geschickt. Versuch es morgen wieder.');
	if (err) {
		console.error('Meldung speichern fehlgeschlagen:', err.message);
		error(500, 'Senden fehlgeschlagen. Versuch es später nochmals.');
	}
	return json({ ok: true }, { status: 201 });
}
