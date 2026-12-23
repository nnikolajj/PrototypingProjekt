import { redirect } from '@sveltejs/kit';
import { findUsers } from '#lib/server/lists.js';

export async function load({ locals, url }) {
	if (!(await locals.getUser())) {
		redirect(303, `/login?weiter=${encodeURIComponent(url.pathname + url.search)}`);
	}
	const q = url.searchParams.get('q')?.trim().slice(0, 60) ?? '';
	return { q, users: await findUsers(locals.supabase, q) };
}
