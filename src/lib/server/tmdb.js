import { TMDB_API_KEY } from '$app/env/private';
import { error } from '@sveltejs/kit';

const BASE = 'https://api.themoviedb.org/3';
const LANG = 'de-DE';
const REGION = 'CH';

/**
 * Ruft einen TMDB-Endpunkt auf. Unterstützt v3-Key (Query-Parameter)
 * und v4-Read-Token (Bearer-Header, erkennbar an der JWT-Form).
 * @param {string} path
 * @param {Record<string, string | number>} [params]
 */
async function tmdb(path, params = {}) {
	if (!TMDB_API_KEY) {
		error(500, 'TMDB_API_KEY fehlt. Lege eine .env-Datei an (siehe .env.example).');
	}

	const url = new URL(BASE + path);
	url.searchParams.set('language', LANG);
	for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));

	/** @type {Record<string, string>} */
	const headers = { accept: 'application/json' };
	if (TMDB_API_KEY.startsWith('eyJ')) headers.authorization = `Bearer ${TMDB_API_KEY}`;
	else url.searchParams.set('api_key', TMDB_API_KEY);

	const res = await fetch(url, { headers });
	if (!res.ok) error(res.status === 404 ? 404 : 502, `TMDB-Fehler ${res.status} bei ${path}`);
	return res.json();
}

/** @param {any} m */
const slim = (m) => ({
	id: m.id,
	title: m.title,
	poster: m.poster_path,
	backdrop: m.backdrop_path,
	year: m.release_date?.slice(0, 4) ?? '',
	rating: Math.round((m.vote_average ?? 0) * 10) / 10,
	popularity: m.popularity ?? 0
});

/**
 * Mehrere TMDB-Seiten zu einer Liste. TMDB liefert manchmal denselben Film auf zwei Seiten,
 * doppelte Filme lassen aber das Poster-Raster abstürzen.
 * @param {{ results: any[] }[]} pages
 */
const mergePages = (pages) => [
	...new Map(pages.flatMap((p) => p.results).map((m) => [m.id, slim(m)])).values()
];

/**
 * Genres für das Tagesprogramm, mit deutschem Namen (spart einen API-Aufruf).
 * Bewusst ohne Doku, TV-Film usw. – es sollen "Abendfilme" sein.
 */
const PROGRAM_GENRES = [
	{ id: 28, name: 'Action' },
	{ id: 12, name: 'Abenteuer' },
	{ id: 16, name: 'Animation' },
	{ id: 35, name: 'Komödie' },
	{ id: 80, name: 'Krimi' },
	{ id: 18, name: 'Drama' },
	{ id: 14, name: 'Fantasy' },
	{ id: 27, name: 'Horror' },
	{ id: 10749, name: 'Liebesfilm' },
	{ id: 878, name: 'Science-Fiction' },
	{ id: 53, name: 'Thriller' },
	{ id: 10751, name: 'Familie' },
	{ id: 9648, name: 'Mystery' },
	{ id: 10752, name: 'Kriegsfilm' },
	{ id: 37, name: 'Western' }
];

/** Sendezeiten wie im TV-Abendprogramm. */
const SLOTS = ['18:00', '20:15', '22:00', '23:45', '01:30'];

/** Heutiges Datum in der Schweiz, z.B. "2026-11-24" – wechselt um Mitternacht. */
const swissDay = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Zurich' });

/**
 * Zufallsgenerator mit Startwert: gleicher Tag → gleiche "Zufälle".
 * So sehen alle Besucher den ganzen Tag dasselbe Programm.
 * @param {string} seedText
 */
function seededRandom(seedText) {
	let h = 2166136261;
	for (const c of seedText) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
	return () => {
		h = (h + 0x6d2b79f5) | 0;
		let t = Math.imul(h ^ (h >>> 15), 1 | h);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/** @type {{ day: string, picks: Promise<any[]> } | null} */
let programCache = null;

/**
 * Tagesprogramm: 5 bekannte, gut bewertete Filme aus 5 verschiedenen Genres.
 * Zufällig, aber pro Tag fest – wie ein Fernsehprogramm, aus dem man wählt.
 */
export function todaysPicks() {
	const day = swissDay();
	if (programCache?.day !== day) {
		const picks = buildProgram(day);
		programCache = { day, picks };
		picks.catch(() => {
			if (programCache?.picks === picks) programCache = null;
		});
	}
	return programCache.picks;
}

/** @param {string} day */
async function buildProgram(day) {
	const rand = seededRandom(day);
	// Genres mischen (Fisher-Yates) und die ersten 5 nehmen.
	const genres = [...PROGRAM_GENRES];
	for (let i = genres.length - 1; i > 0; i--) {
		const j = Math.floor(rand() * (i + 1));
		[genres[i], genres[j]] = [genres[j], genres[i]];
	}
	genres.length = SLOTS.length;
	// Seitenwahl vorab, damit die Reihenfolge der Zufallszahlen fix ist.
	const pages = genres.map(() => 1 + Math.floor(rand() * 3));
	const offsets = genres.map(() => rand());

	const lists = await Promise.all(
		genres.map(async (g, i) => {
			/** @param {number} page */
			const discover = (page) =>
				tmdb('/discover/movie', {
					with_genres: g.id,
					sort_by: 'vote_count.desc',
					'vote_count.gte': 1500,
					'vote_average.gte': 6.8,
					include_adult: 'false',
					page
				});
			let { results } = await discover(pages[i]);
			if (!results.length && pages[i] > 1) ({ results } = await discover(1));
			return results.filter((/** @type {any} */ m) => m.poster_path);
		})
	);

	/** @type {Set<number>} */
	const used = new Set();
	/** @type {(ReturnType<typeof slim> & { genre: string })[]} */
	const program = [];
	genres.forEach((g, i) => {
		const pool = lists[i].filter((/** @type {any} */ m) => !used.has(m.id));
		if (!pool.length) return;
		const movie = pool[Math.floor(offsets[i] * pool.length)];
		used.add(movie.id);
		program.push({ ...slim(movie), genre: g.name });
	});
	return program.map((m, i) => ({ ...m, slot: SLOTS[i] }));
}

/** @param {string} query */
export async function search(query) {
	const { results } = await tmdb('/search/movie', { query, include_adult: 'false' });
	return results.map(slim);
}

/** Aufgaben von TMDB auf Deutsch, für die Personensuche. @type {Record<string, string>} */
const DEPARTMENTS = { Acting: 'Schauspiel', Directing: 'Regie', Writing: 'Drehbuch' };

/** Die 8 bekanntesten Personen zum Suchbegriff. @param {string} query */
export async function searchPeople(query) {
	const { results } = await tmdb('/search/person', { query, include_adult: 'false' });
	return results
		.filter((/** @type {any} */ p) => DEPARTMENTS[p.known_for_department])
		.slice(0, 8)
		.map((/** @type {any} */ p) => ({
			id: p.id,
			name: p.name,
			profile: p.profile_path,
			note: DEPARTMENTS[p.known_for_department]
		}));
}

export async function genres() {
	const { genres } = await tmdb('/genre/movie/list');
	return /** @type {{id:number,name:string}[]} */ (genres);
}

export const SORTS = /** @type {const} */ ({
	beliebt: 'popularity.desc',
	bewertung: 'vote_average.desc',
	neuste: 'primary_release_date.desc'
});

/**
 * Filme nach Filter. Mehrere Genres: der Film muss alle haben.
 * @param {{ genres?: number[], sterne?: number, reviews?: number,
 *   sort?: keyof typeof SORTS, page?: number, gratis?: boolean }} filter
 */
export async function discover({ genres = [], sterne = 0, reviews = 0, sort = 'beliebt', page = 1, gratis = false }) {
	/** @type {Record<string, string | number>} */
	const params = { sort_by: SORTS[sort], page };
	if (gratis) {
		params.watch_region = REGION;
		params.with_watch_monetization_types = 'free|ads';
	}
	if (genres.length) params.with_genres = genres.join(',');
	if (sterne) params['vote_average.gte'] = sterne;
	// Nach Bewertung sortiert mindestens 50 Reviews, sonst stehen Filme mit 1 × 10 Sternen oben
	const minReviews = sort === 'bewertung' ? Math.max(reviews, 50) : reviews;
	if (minReviews) params['vote_count.gte'] = minReviews;
	// Nach Datum sortiert keine angekündigten Filme aus der Zukunft zeigen
	if (sort === 'neuste') params['primary_release_date.lte'] = swissDay();

	const data = await tmdb('/discover/movie', params);
	return {
		movies: data.results.map(slim),
		totalPages: Math.min(data.total_pages, 500),
		total: data.total_results
	};
}

/** Nach Note sortiert. Mindestens 5000 Bewertungen, sonst stehen unbekannte Filme oben. @param {number} page */
const topRated = (page) =>
	tmdb('/discover/movie', {
		sort_by: 'vote_average.desc',
		'vote_count.gte': 5000,
		include_adult: 'false',
		page
	});

/** Eine Seite mehr als nötig, weil doppelte Filme wegfallen. */
export async function top100() {
	const pages = await Promise.all([1, 2, 3, 4, 5, 6].map(topRated));
	return mergePages(pages).slice(0, 100);
}

export async function newest() {
	const pages = await Promise.all(
		[1, 2].map((page) => tmdb('/movie/now_playing', { page, region: REGION }))
	);
	return mergePages(pages).sort((a, b) => b.year.localeCompare(a.year));
}

/** @type {{ day: string, images: Promise<TileImages> } | null} */
let tileCache = null;

/**
 * @typedef {{ genres: Record<number, string | null>, alle: string | null,
 *   top100: string | null, neuste: string | null, gratis: string | null }} TileImages
 */

/** Hintergrundbilder für die Kacheln, pro Tag fest. */
export function tileImages() {
	const day = swissDay();
	if (tileCache?.day !== day) {
		const images = buildTileImages(day);
		tileCache = { day, images };
		images.catch(() => {
			if (tileCache?.images === images) tileCache = null;
		});
	}
	return tileCache.images;
}

/** @param {{ backdrop: string | null }[]} movies @param {() => number} rand */
function pickBackdrop(movies, rand) {
	const withImage = movies.filter((m) => m.backdrop).slice(0, 10);
	return withImage.length ? withImage[Math.floor(rand() * withImage.length)].backdrop : null;
}

/** @param {string} day @returns {Promise<TileImages>} */
async function buildTileImages(day) {
	const rand = seededRandom(`kacheln-${day}`);
	const list = await genres();
	const [perGenre, popular, top, neu, frei] = await Promise.all([
		Promise.all(list.map((g) => discover({ genres: [g.id], reviews: 100 }).then((r) => r.movies))),
		tmdb('/movie/popular', { region: REGION }).then((d) => d.results.map(slim)),
		topRated(1).then((d) => d.results.map(slim)),
		newest(),
		discover({ gratis: true }).then((r) => r.movies)
	]);
	return {
		genres: Object.fromEntries(list.map((g, i) => [g.id, pickBackdrop(perGenre[i], rand)])),
		alle: pickBackdrop(popular, rand),
		top100: pickBackdrop(top, rand),
		neuste: pickBackdrop(neu, rand),
		gratis: pickBackdrop(frei, rand)
	};
}

const DIRECTING = ['Director'];
/** Ohne "Novel" und "Characters": Vorlagen zählen nicht als Drehbuch. */
const WRITING = ['Screenplay', 'Writer', 'Story'];

/**
 * Personen aus dem Team mit einem dieser Jobs, jede nur einmal.
 * @param {any[] | undefined} crew @param {string[]} jobs
 */
function crewWith(crew, jobs) {
	/** @type {Map<number, string>} */
	const people = new Map();
	for (const c of crew ?? []) if (jobs.includes(c.job)) people.set(c.id, c.name);
	return [...people].map(([id, name]) => ({ id, name }));
}

/**
 * Person mit ihren Filmen, aufgeteilt nach Schauspiel, Regie und Drehbuch.
 * @param {string | number} id
 */
export async function person(id) {
	const p = await tmdb(`/person/${id}`, { append_to_response: 'movie_credits' });

	/** Bekannteste zuerst, jeder Film nur einmal. @param {any[]} credits */
	const movies = (credits) =>
		[...new Map(credits.filter((c) => !c.adult).map((c) => [c.id, c])).values()]
			.sort((a, b) => b.vote_count - a.vote_count)
			.map(slim);
	/** @param {string[]} jobs */
	const crew = (jobs) => (p.movie_credits?.crew ?? []).filter((/** @type {any} */ c) => jobs.includes(c.job));
	// Auftritte als sich selbst (Dokus, Making-ofs) weglassen
	const acting = (p.movie_credits?.cast ?? []).filter(
		(/** @type {any} */ c) => !/^(self|himself|herself)\b|\bselbst\b/i.test(c.character ?? '')
	);

	return {
		name: /** @type {string} */ (p.name),
		profile: /** @type {string | null} */ (p.profile_path),
		biography: /** @type {string} */ (p.biography ?? ''),
		birthday: /** @type {string | null} */ (p.birthday),
		deathday: /** @type {string | null} */ (p.deathday),
		birthplace: /** @type {string | null} */ (p.place_of_birth),
		sections: [
			{ value: 'Acting', label: 'Schauspiel', movies: movies(acting) },
			{ value: 'Directing', label: 'Regie', movies: movies(crew(DIRECTING)) },
			{ value: 'Writing', label: 'Drehbuch', movies: movies(crew(WRITING)) }
		]
			.filter((s) => s.movies.length)
			.sort((a, b) => Number(b.value === p.known_for_department) - Number(a.value === p.known_for_department))
	};
}

/** @param {string | number} id */
export async function movie(id) {
	const m = await tmdb(`/movie/${id}`, {
		append_to_response: 'videos,credits,watch/providers,recommendations',
		include_video_language: 'de,en,null'
	});

	const videos = /** @type {any[]} */ (m.videos?.results ?? []).filter((v) => v.site === 'YouTube');
	const trailer =
		videos.find((v) => v.type === 'Trailer' && v.iso_639_1 === 'de') ??
		videos.find((v) => v.type === 'Trailer') ??
		videos[0];

	const providers = m['watch/providers']?.results?.[REGION] ?? null;

	return {
		...slim(m),
		originalTitle: m.original_title,
		tagline: m.tagline,
		overview: m.overview,
		runtime: m.runtime,
		genres: /** @type {{id:number,name:string}[]} */ (m.genres),
		releaseDate: m.release_date,
		voteCount: m.vote_count,
		directors: crewWith(m.credits?.crew, DIRECTING),
		writers: crewWith(m.credits?.crew, WRITING),
		cast: (m.credits?.cast ?? []).slice(0, 30).map((/** @type {any} */ c) => ({
			id: c.id,
			name: c.name,
			profile: c.profile_path,
			note: c.character
		})),
		trailerKey: trailer?.key ?? null,
		providers: providers && {
			link: providers.link,
			flatrate: providers.flatrate ?? [],
			rent: providers.rent ?? [],
			buy: providers.buy ?? [],
			// Gratis (free) und gratis mit Werbung (ads)
			free: [
				...new Map(
					[...(providers.free ?? []), ...(providers.ads ?? [])].map((/** @type {any} */ p) => [p.provider_id, p])
				).values()
			]
		},
		recommendations: (m.recommendations?.results ?? []).slice(0, 12).map(slim)
	};
}

/** Kleiner Zwischenspeicher, damit die Map nicht bei jedem Seitenaufruf rund 25 TMDB-Anfragen macht. */
const MAP_TTL = 60 * 60 * 1000;
/** @type {Map<number, { at: number, data: Promise<any> }>} */
const mapCache = new Map();

/**
 * Film-Map mit drei Ebenen rund um einen Film:
 * Ebene 1 = passendste Filme (Empfehlung, Regie, Genre, Themen, Bewertung), Ebene 2 = deren Empfehlungen,
 * Ebene 3 = noch eine Stufe weiter.
 * Jeder Knoten kennt seinen "parent", damit das Layout Äste bilden kann.
 * @param {number | string} centerId
 */
export function movieMap(centerId) {
	const id = Number(centerId);
	const hit = mapCache.get(id);
	if (hit && Date.now() - hit.at < MAP_TTL) return hit.data;

	const data = buildMap(id);
	mapCache.set(id, { at: Date.now(), data });
	data.catch(() => mapCache.delete(id));
	if (mapCache.size > 100) mapCache.delete(mapCache.keys().next().value ?? id);
	return data;
}

const RING1_SIZE = 12;
/** Plätze im innersten Ring für bekannte, gut bewertete Filme des Genres. */
const CLASSICS = 2;

/** Je seltener ein Genre, desto mehr sagt es über die Ähnlichkeit aus (Standard: 1). @type {Record<number, number>} */
const GENRE_WEIGHT = {
	37: 4,
	10752: 3,
	27: 2.5,
	16: 2.5,
	10402: 2.5,
	36: 2,
	878: 2,
	14: 1.6,
	9648: 1.6,
	10749: 1.4,
	80: 1.4,
	10751: 1.2,
	53: 0.8,
	18: 0.5
};
/** @param {number} id */
const genreWeight = (id) => GENRE_WEIGHT[id] ?? 1;
/** @param {number[]} ids */
const weightSum = (ids) => ids.reduce((sum, id) => sum + genreWeight(id), 0);

/** @type {Record<number, string>} */
const GENRE_NAMES = {
	...Object.fromEntries(PROGRAM_GENRES.map((g) => [g.id, g.name])),
	36: 'Historie',
	99: 'Dokumentarfilm',
	10402: 'Musik',
	10770: 'TV-Film'
};

/** Gemeinsame Genres zweier Filme, 0 bis 1. @param {number[]} a @param {number[]} b */
function genreOverlap(a, b) {
	const all = weightSum([...new Set([...a, ...b])]);
	return all ? weightSum(a.filter((id) => b.includes(id))) / all : 0;
}

/**
 * Wie gut passt ein Film zum Film in der Mitte?
 * @param {any} m
 * @param {{ genres: number[], rank?: number, sameDirector?: boolean, sameKeywords?: boolean }} context
 *   rank = Platz in den TMDB-Empfehlungen
 */
function similarity(m, { genres, rank, sameDirector, sameKeywords }) {
	const recommended = rank === undefined ? 0 : 3 - rank * 0.08;
	const votes = m.vote_count ?? 0;
	const known = Math.min(1, Math.log10(votes + 1) / 4) * 1.5;
	const good = Math.max(0, (m.vote_average ?? 0) - 6) * 0.4;
	const obscure = !recommended && votes < 100 ? -3 : 0;
	return (
		recommended +
		(sameDirector ? 1.5 : 0) +
		(sameKeywords ? 0.8 : 0) +
		genreOverlap(genres, m.genre_ids ?? []) * 3 +
		known +
		good +
		obscure
	);
}

/** @param {number} centerId */
async function buildMap(centerId) {
	/** @param {string} path @param {Record<string, string | number>} [params] */
	const optional = (path, params) => tmdb(path, params).catch(() => null);

	const center = await tmdb(`/movie/${centerId}`, {
		append_to_response: 'recommendations,credits,keywords'
	});
	/** @type {number[]} */
	const genres = center.genres.map((/** @type {any} */ g) => g.id);
	const mainGenre = [...genres].sort((a, b) => genreWeight(b) - genreWeight(a))[0];
	const directors = crewWith(center.credits?.crew, DIRECTING).slice(0, 2);
	const keywords = (center.keywords?.keywords ?? []).slice(0, 12).map((/** @type {any} */ k) => k.id);

	const [classicPage, keywordPage, ...directorPages] = await Promise.all([
		mainGenre &&
			optional('/discover/movie', {
				with_genres: mainGenre,
				sort_by: 'vote_average.desc',
				'vote_count.gte': 1500,
				include_adult: 'false'
			}),
		mainGenre &&
			keywords.length &&
			optional('/discover/movie', {
				with_genres: mainGenre,
				with_keywords: keywords.join('|'),
				sort_by: 'vote_count.desc',
				include_adult: 'false'
			}),
		...directors.map((d) => optional(`/person/${d.id}/movie_credits`))
	]);

	/** Bekannte Regie pro Film. @type {Map<number, Set<number>>} */
	const directedBy = new Map();
	/** @param {number} movieId @param {number} personId */
	const addDirector = (movieId, personId) => {
		directedBy.set(movieId, (directedBy.get(movieId) ?? new Set()).add(personId));
	};

	/** @type {any[]} */
	const recommended = center.recommendations?.results ?? [];
	/** @type {any[]} */
	const classics = classicPage?.results ?? [];
	/** @type {any[]} */
	const themed = keywordPage?.results ?? [];
	const directed = directorPages.flatMap((page, i) =>
		(page?.crew ?? []).filter((/** @type {any} */ c) => c.job === 'Director').map((/** @type {any} */ m) => {
			addDirector(m.id, directors[i].id);
			return m;
		})
	);
	directors.forEach((d) => addDirector(center.id, d.id));

	const classicIds = new Set(classics.map((m) => m.id));
	const themedIds = new Set(themed.map((m) => m.id));
	/** @param {any} m @param {number} [rank] */
	const score = (m, rank) =>
		similarity(m, {
			genres,
			rank,
			sameDirector: directors.some((d) => directedBy.get(m.id)?.has(d.id)),
			sameKeywords: themedIds.has(m.id)
		});

	/** Empfehlungen eines Films, die passendsten zuerst. @param {any[] | undefined} list */
	const byScore = (list) =>
		(list ?? [])
			.map((m, rank) => ({ m, s: score(m, rank) }))
			.filter(({ m }) => m.poster_path)
			.sort((a, b) => b.s - a.s)
			.map(({ m }) => m);

	/** @type {Map<number, any>} */
	const nodes = new Map();
	/** @type {{source:number,target:number,director?:boolean}[]} */
	const links = [];

	/** @param {any} m @param {number} ring @param {any} parent */
	const reason = (m, ring, parent) => {
		if (ring === 0) return '';
		const director = directors.find((d) => directedBy.get(m.id)?.has(d.id));
		if (director) return `Auch von ${director.name}`;
		if (ring > 1 || recommended.some((r) => r.id === m.id)) return `Empfohlen zu «${parent.title}»`;
		if (themedIds.has(m.id)) return `Ähnliche Themen wie «${parent.title}»`;
		return `Bekannter Film im Genre ${GENRE_NAMES[mainGenre] ?? 'dieses Films'}`;
	};

	/** @param {any} m @param {number} ring @param {any} parent */
	const add = (m, ring, parent) => {
		if (nodes.has(m.id)) {
			// Schon vorhanden: nur Querverbindung zeichnen (zeigt Verwandtschaft).
			if (nodes.get(m.id).ring !== 0) links.push({ source: parent.id, target: m.id });
			return false;
		}
		/** @type {number[]} */
		const genreIds = m.genre_ids ?? genres;
		nodes.set(m.id, {
			...slim(m),
			overview: m.overview ?? '',
			genreIds,
			genres: genreIds.map((id) => GENRE_NAMES[id]).filter(Boolean),
			ring,
			parent: parent?.id ?? null,
			reason: reason(m, ring, parent)
		});
		if (parent) links.push({ source: parent.id, target: m.id });
		return true;
	};
	/**
	 * Hängt bis zu n neue Filme an einen Film. Schon vorhandene unter den ersten n werden nur verbunden.
	 * @param {any[] | undefined} list @param {number} n @param {number} ring @param {any} parent
	 */
	const branch = (list, n, ring, parent) => {
		/** @type {any[]} */
		const added = [];
		byScore(list).forEach((m, i) => {
			if (added.length < n && (i < n || !nodes.has(m.id)) && add(m, ring, parent)) added.push(m);
		});
		return added;
	};
	add(center, 0, null);

	// Ebene 1: die passendsten Filme aus allen Quellen
	const pool = new Map([...recommended, ...directed, ...classics, ...themed].map((m) => [m.id, m]));
	pool.delete(center.id);
	const rankOf = new Map(recommended.map((m, i) => [m.id, i]));
	const ranked = [...pool.values()]
		.filter((m) => m.poster_path)
		.map((m) => ({ m, s: score(m, rankOf.get(m.id)) }))
		.sort((a, b) => b.s - a.s)
		.map(({ m }) => m);
	const top = ranked.slice(0, RING1_SIZE);
	const missing = Math.max(0, CLASSICS - top.filter((m) => classicIds.has(m.id)).length);
	const extra = ranked
		.slice(RING1_SIZE)
		.filter((m) => classicIds.has(m.id) && genreOverlap(genres, m.genre_ids ?? []) >= 0.3)
		.slice(0, missing);
	const ring1 = [...top.slice(0, RING1_SIZE - extra.length), ...extra];
	ring1.forEach((m) => add(m, 1, center));

	// Ebene 2: je 3 neue Empfehlungen pro Film aus Ebene 1
	const second = await Promise.all(
		ring1.map((m) => optional(`/movie/${m.id}`, { append_to_response: 'recommendations,credits' }))
	);
	/** @type {any[]} */
	const ring2 = [];
	second.forEach((detail, i) => {
		for (const d of crewWith(detail?.credits?.crew, DIRECTING)) addDirector(ring1[i].id, d.id);
		ring2.push(...branch(detail?.recommendations?.results, 3, 2, ring1[i]));
	});

	// Ebene 3: von den 8 bekanntesten Filmen aus Ebene 2 je 3 neue
	const seeds = [...ring2].sort((a, b) => b.popularity - a.popularity).slice(0, 8);
	const third = await Promise.all(seeds.map((m) => optional(`/movie/${m.id}/recommendations`)));
	third.forEach((page, i) => branch(page?.results, 3, 3, seeds[i]));

	linkDirectors([...nodes.values()], links, directedBy);
	return { nodes: [...nodes.values()], links };
}

/**
 * Verbindet Filme mit gleicher Regie, wenn sie auch ein Genre teilen.
 * @param {any[]} nodes
 * @param {{source:number,target:number,director?:boolean}[]} links
 * @param {Map<number, Set<number>>} directedBy
 */
function linkDirectors(nodes, links, directedBy) {
	nodes.forEach((a, i) => {
		for (const b of nodes.slice(i + 1)) {
			const sameDirector = [...(directedBy.get(a.id) ?? [])].some((d) => directedBy.get(b.id)?.has(d));
			if (!sameDirector || !genreOverlap(a.genreIds, b.genreIds)) continue;
			const link = links.find(
				(l) => (l.source === a.id && l.target === b.id) || (l.source === b.id && l.target === a.id)
			);
			if (link) link.director = true;
			else links.push({ source: a.id, target: b.id, director: true });
		}
	});
}
