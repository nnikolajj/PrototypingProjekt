import { error } from '@sveltejs/kit';
import { genres, discover } from '#lib/server/tmdb.js';
import { readFilter, filterOptions } from '#lib/server/filter.js';

export async function load({ params, url }) {
	const all = await genres();
	const genre = all.find((g) => g.id === Number(params.id));
	if (!genre) error(404, 'Genre nicht gefunden');

	const subgenres = all.filter((g) => g.id !== genre.id);
	// Ab 50 Reviews vorausgewählt, sonst stehen bei "Neuste" fast nur Filme ohne Bewertung
	const filter = readFilter(url.searchParams, { genreKey: 'subgenre', genres: subgenres, reviews: 50 });

	return {
		genre,
		subgenres,
		filter,
		options: filterOptions,
		...(await discover({ ...filter, genres: filter.genre ? [genre.id, filter.genre] : [genre.id] }))
	};
}
