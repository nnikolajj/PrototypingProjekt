import { SORTS } from '#lib/server/tmdb.js';

const STERNE = [0, 5, 6, 7, 8];
const REVIEWS = [0, 50, 500, 5000];

/**
 * Liest eine Zahl aus der URL und nimmt nur erlaubte Werte an.
 * @param {URLSearchParams} q @param {string} key @param {number[]} allowed @param {number} fallback
 */
const pick = (q, key, allowed, fallback) => {
	const n = Number(q.get(key) || NaN);
	return allowed.includes(n) ? n : fallback;
};

/**
 * Film-Filter aus der URL, für Gratis und Genres.
 * @param {URLSearchParams} q
 * @param {{ genreKey: string, genres: { id: number, name: string }[], reviews?: number }} options
 *   genreKey = Name des Genre-Felds in der URL, reviews = Vorauswahl
 */
export function readFilter(q, { genreKey, genres, reviews = 0 }) {
	const sort = q.get('sort') ?? '';
	return {
		genre: pick(q, genreKey, genres.map((g) => g.id), 0),
		sterne: pick(q, 'sterne', STERNE, 0),
		reviews: pick(q, 'reviews', REVIEWS, reviews),
		gratis: q.get('gratis') === '1',
		sort: /** @type {keyof typeof SORTS} */ (Object.hasOwn(SORTS, sort) ? sort : 'beliebt'),
		page: Math.min(500, Math.max(1, Math.trunc(Number(q.get('seite'))) || 1))
	};
}

export const filterOptions = { sterne: STERNE, reviews: REVIEWS };
