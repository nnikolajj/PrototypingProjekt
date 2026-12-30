import { error, redirect } from '@sveltejs/kit';
import { getCurrentProfile, canWatch } from '#lib/server/session.js';

export async function GET({ params, locals, url }) {
	if (!/^\d+$/.test(params.id)) error(404, 'Film nicht gefunden');
	const profile = await getCurrentProfile(locals);
	if (!profile) redirect(303, `/login?weiter=${encodeURIComponent(url.pathname)}`);
	if (!canWatch(profile.role)) redirect(303, `/film/${params.id}`);

	// Die Adresse liegt nur in der Datenbank; die Policy prüft die Rolle nochmals.
	const { data } = await locals.supabase
		.from('stream_sources')
		.select('url_template')
		.eq('name', 'en')
		.maybeSingle();
	if (!data) error(404, 'Keine englische Version verfügbar');

	redirect(303, data.url_template.replace('{id}', params.id));
}
