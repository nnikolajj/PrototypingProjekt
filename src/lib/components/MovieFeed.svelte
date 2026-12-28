<script>
	import { tick } from 'svelte';
	import { page as current } from '$app/state';
	import { preloadData, snapshot } from '$app/navigation';
	import MovieGrid from '#lib/components/MovieGrid.svelte';

	/** So viele Seiten laden von selbst, danach kommt der Knopf. */
	const AUTO_PAGES = 4;

	/** @type {{ movies: any[], page: number, totalPages: number }} */
	let { movies, page, totalPages } = $props();

	/** @type {any[]} */
	let more = $state.raw([]);
	let loaded = $state(0);
	let autoLeft = $state(AUTO_PAGES);
	let loading = $state(false);
	let failed = $state(false);

	// TMDB liefert manchmal denselben Film auf zwei Seiten
	const all = $derived([...new Map([...movies, ...more].map((m) => [m.id, m])).values()]);
	const hasMore = $derived(page + loaded < totalPages);
	const next = $derived.by(() => {
		const q = new URLSearchParams(current.url.search);
		q.set('seite', String(page + loaded + 1));
		return `${current.url.pathname}?${q}`;
	});

	async function load() {
		if (loading || !hasMore) return;
		loading = true;
		failed = false;
		const result = await preloadData(next).catch(() => null);
		if (result?.type === 'loaded' && result.status === 200) {
			more = [...more, ...result.data.movies];
			loaded++;
			autoLeft--;
		} else {
			failed = true;
		}
		loading = false;
	}

	function loadByHand() {
		if (!failed) autoLeft = AUTO_PAGES + 1;
		load();
	}

	/** Lädt nach, sobald das Ende der Liste in die Nähe kommt. @param {HTMLElement} node */
	function autoLoad(node) {
		const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && load(), {
			rootMargin: '800px'
		});
		observer.observe(node);
		return () => observer.disconnect();
	}

	// Zurück von einem Film: gleiche Liste, gleiche Stelle
	snapshot({
		id: 'movie-feed',
		capture: () => ({ more, loaded, autoLeft, y: scrollY }),
		restore: async (saved) => {
			({ more, loaded, autoLeft } = saved);
			await tick();
			scrollTo({ top: saved.y, behavior: 'instant' });
		}
	});
</script>

<MovieGrid movies={all} />

<div class="end" aria-live="polite">
	{#if failed}
		<p class="muted">Weitere Filme konnten nicht geladen werden.</p>
		<button class="btn btn-ghost" onclick={loadByHand}>Nochmals versuchen</button>
	{:else if hasMore && (loading || autoLeft > 0)}
		<p class="muted">Weitere Filme werden geladen …</p>
		{#key loaded}<div {@attach autoLoad}></div>{/key}
	{:else if hasMore}
		<button class="btn btn-ghost" onclick={loadByHand}>Mehr anzeigen</button>
	{:else if loaded}
		<p class="muted">Das waren alle Filme.</p>
	{/if}
	{#if hasMore}
		<noscript><a class="btn btn-ghost" href={next}>Nächste Seite</a></noscript>
	{/if}
</div>

<style>
	.end {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
		margin-top: 3rem;
	}
</style>
