import { getCurrentProfile } from '#lib/server/session.js';
import { watchlistIds } from '#lib/server/lists.js';

export async function load({ locals, depends }) {
	depends('app:merkliste');
	const user = await getCurrentProfile(locals);
	return { user, watchlist: user ? await watchlistIds(locals.supabase, user.id) : [] };
}
