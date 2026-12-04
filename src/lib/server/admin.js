import { error } from '@sveltejs/kit';
import { createClient } from '@supabase/supabase-js';
import { PUBLIC_SUPABASE_URL } from '$app/env/public';
import { SUPABASE_SERVICE_ROLE_KEY } from '$app/env/private';

/**
 * Supabase-Client mit Service-Role-Key. Umgeht Row Level Security,
 * deshalb nur serverseitig und nur für geprüfte Anfragen verwenden.
 */
export function adminClient() {
	if (!PUBLIC_SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
		error(500, 'SUPABASE_SERVICE_ROLE_KEY fehlt. Lege ihn in der .env bzw. als Secret an (siehe src/env.ts).');
	}
	return createClient(PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
		auth: { persistSession: false, autoRefreshToken: false }
	});
}
