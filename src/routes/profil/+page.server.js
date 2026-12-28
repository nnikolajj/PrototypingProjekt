import { fail, redirect } from '@sveltejs/kit';
import { avatarError, uploadAvatar } from '#lib/server/session.js';
import { myLists, setTop10 } from '#lib/server/lists.js';

export async function load({ locals, parent }) {
	const { user } = await parent();
	if (!user) redirect(303, '/login?weiter=/profil');
	const [lists, reports] = await Promise.all([
		myLists(locals.supabase, user.id),
		user.role === 'admin' ? locals.supabase.from('feedback').select('id', { count: 'exact', head: true }) : null
	]);
	return { lists, reportCount: reports?.count ?? 0 };
}

export const actions = {
	update: async ({ request, locals }) => {
		const user = await locals.getUser();
		if (!user) redirect(303, '/login?weiter=/profil');

		const form = await request.formData();
		const name = String(form.get('name') ?? '').trim();
		const avatar = /** @type {File | null} */ (form.get('avatar'));

		/** @type {Record<string, string>} */
		const errors = {};
		if (name.length < 2 || name.length > 60) errors.name = 'Bitte gib deinen Namen ein (2–60 Zeichen).';
		const avErr = avatarError(avatar);
		if (avErr) errors.avatar = avErr;
		if (Object.keys(errors).length) return fail(400, { name, errors });

		const { error } = await locals.supabase.from('profiles').update({ name }).eq('id', user.id);
		if (error) return fail(500, { name, message: `Speichern fehlgeschlagen: ${error.message}` });

		if (avatar && avatar.size > 0) {
			const err = await uploadAvatar(locals.supabase, user.id, avatar);
			if (err) return fail(500, { name, message: err });
		}

		return { saved: true };
	},

	top10: async ({ request, locals }) => {
		const user = await locals.getUser();
		if (!user) redirect(303, '/login?weiter=/profil');

		const raw = String((await request.formData()).get('ids') ?? '');
		const ids = raw ? raw.split(',').map(Number) : [];
		if (ids.length > 10 || new Set(ids).size !== ids.length || !ids.every((id) => Number.isInteger(id) && id > 0)) {
			return fail(400, { topMessage: 'Ungültige Top 10' });
		}

		const err = await setTop10(locals.supabase, ids);
		if (err) return fail(500, { topMessage: err });
		return { topSaved: true };
	},

	logout: async ({ locals }) => {
		await locals.supabase.auth.signOut();
		redirect(303, '/');
	}
};
