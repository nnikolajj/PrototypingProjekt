import { error, fail } from '@sveltejs/kit';
import { requireAdmin } from '#lib/server/session.js';

export async function load({ locals }) {
	await requireAdmin(locals, '/admin/meldungen');
	const { data, error: err } = await locals.supabase
		.from('feedback')
		.select('id, title, body, page, created_at, author:profiles (username, name)')
		.order('created_at', { ascending: false });
	if (err) error(500, `Meldungen konnten nicht geladen werden: ${err.message}`);
	return { items: /** @type {any[]} */ (data) };
}

export const actions = {
	delete: async ({ request, locals }) => {
		await requireAdmin(locals, '/admin/meldungen');
		const id = Number((await request.formData()).get('id'));
		if (!Number.isInteger(id) || id <= 0) return fail(400, { message: 'Ungültige Meldung.' });

		const { error: err } = await locals.supabase.from('feedback').delete().eq('id', id);
		if (err) return fail(500, { message: `Löschen fehlgeschlagen: ${err.message}` });
		return { deleted: true };
	}
};
