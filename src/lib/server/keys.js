import { adminClient } from '#lib/server/admin.js';

/**
 * Prüft einen Stream-Schlüssel gegen die Tabelle stream_keys (nur aktive Schlüssel gelten).
 * @param {string | null | undefined} key
 */
export async function isValidKey(key) {
	if (!key || key.length < 32) return false;

	const { data } = await adminClient()
		.from('stream_keys')
		.select('id')
		.eq('key', key)
		.eq('active', true)
		.maybeSingle();

	return !!data;
}
