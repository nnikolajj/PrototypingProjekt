import { genres, discover } from '#lib/server/tmdb.js';
import { readFilter, filterOptions } from '#lib/server/filter.js';

export async function load({ url }) {
	const all = await genres();
	const filter = readFilter(url.searchParams, { genreKey: 'genre', genres: all });

	return {
		genres: all,
		filter,
		options: filterOptions,
		...(await discover({ ...filter, genres: filter.genre ? [filter.genre] : [], gratis: true }))
	};
}
