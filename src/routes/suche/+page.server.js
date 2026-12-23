import { search, searchPeople } from '#lib/server/tmdb.js';

export async function load({ url }) {
	const q = url.searchParams.get('q')?.trim() ?? '';
	const [movies, people] = q ? await Promise.all([search(q), searchPeople(q)]) : [[], []];
	return { q, movies, people };
}
