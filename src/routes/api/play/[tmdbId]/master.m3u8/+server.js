import { error, redirect } from '@sveltejs/kit';
import { adminClient } from '#lib/server/admin.js';
import { isValidKey } from '#lib/server/keys.js';
import { extractVoe } from '#lib/server/voe.ts';

/**
 * Stream für externe Player (z.B. Jarvis auf dem Apple TV), die sich nicht einloggen können.
 * Aufruf: /api/play/<tmdb-id>/master.m3u8?key=<Schlüssel aus stream_keys>
 */
export async function GET({ params, url }) {
	const key = url.searchParams.get('key') ?? '';
	if (!(await isValidKey(key))) error(403, 'Ungültiger Schlüssel');
	if (!/^\d+$/.test(params.tmdbId)) error(404, 'Film nicht gefunden');

	const { data } = await adminClient()
		.from('Filme')
		.select('detail')
		.eq('tmdb_id', params.tmdbId)
		.order('id')
		.limit(1)
		.maybeSingle();
	if (!data?.detail) error(404, 'Film nicht gefunden');

	let stream;
	try {
		stream = (await extractVoe(data.detail)).url;
	} catch (e) {
		console.error('VOE-Extraktion fehlgeschlagen:', e instanceof Error ? e.message : e);
		error(502, 'Stream konnte nicht geladen werden');
	}

	redirect(302, `/api/hls?u=${encodeURIComponent(stream)}&key=${encodeURIComponent(key)}`);
}
