import { genres, gratis, GRATIS_SORTS } from '#lib/server/tmdb.js';

const STERNE = [0, 5, 6, 7, 8];
const REVIEWS = [0, 50, 500, 5000];

/**
 * Liest eine Zahl aus der URL und nimmt nur erlaubte Werte an.
 * @param {URLSearchParams} q @param {string} key @param {number[]} allowed
 */
const pick = (q, key, allowed) => {
	const n = Number(q.get(key));
	return allowed.includes(n) ? n : 0;
};

export async function load({ url }) {
	const q = url.searchParams;
	const all = await genres();

	const genreId = Number(q.get('genre'));
	const sortParam = q.get('sort') ?? '';
	const filter = {
		genre: all.some((g) => g.id === genreId) ? genreId : null,
		sterne: pick(q, 'sterne', STERNE),
		reviews: pick(q, 'reviews', REVIEWS),
		sort: /** @type {keyof typeof GRATIS_SORTS} */ (Object.hasOwn(GRATIS_SORTS, sortParam) ? sortParam : 'beliebt'),
		page: Math.min(500, Math.max(1, Math.trunc(Number(q.get('seite'))) || 1))
	};

	return {
		genres: all,
		filter,
		sterneOptions: STERNE,
		reviewOptions: REVIEWS,
		...(await gratis(filter))
	};
}
