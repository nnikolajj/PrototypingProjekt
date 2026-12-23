import { error, redirect } from '@sveltejs/kit';
import { publicProfile } from '#lib/server/lists.js';
import { USERNAME_RE } from '#lib/server/session.js';

export async function load({ locals, params, url }) {
	if (!(await locals.getUser())) redirect(303, `/login?weiter=${encodeURIComponent(url.pathname)}`);

	const username = params.username.toLowerCase();
	const result = USERNAME_RE.test(username) ? await publicProfile(locals.supabase, username) : null;
	if (!result) error(404, 'User nicht gefunden');
	return result;
}
