import { todaysPicks, tileImages } from '#lib/server/tmdb.js';

export async function load() {
	const picks = await todaysPicks();
	return {
		picks,
		tileImages: tileImages()
	};
}
