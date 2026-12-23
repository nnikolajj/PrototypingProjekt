import { error } from '@sveltejs/kit';
import { person } from '#lib/server/tmdb.js';

export async function load({ params }) {
	if (!/^\d+$/.test(params.id)) error(404, 'Person nicht gefunden');
	return { person: await person(params.id) };
}
