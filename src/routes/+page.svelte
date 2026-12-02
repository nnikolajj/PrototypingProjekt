<script>
	import SearchBar from '#lib/components/SearchBar.svelte';
	import MovieCard from '#lib/components/MovieCard.svelte';
	import MovieMap from '#lib/components/MovieMap.svelte';
	import ImageTile from '#lib/components/ImageTile.svelte';

	let { data } = $props();

	const today = new Date().toLocaleDateString('de-CH', {
		weekday: 'long',
		day: 'numeric',
		month: 'long'
	});

	const tiles = /** @type {const} */ ([
		{ key: 'gratis', href: '/gratis', label: 'Gratis', sub: 'Legal & kostenlos schauen', icon: '🎁' },
		{ key: 'top100', href: '/top-100', label: 'Top 100', sub: 'Die bestbewerteten Filme', icon: '🏆' },
		{ key: 'neuste', href: '/neuste', label: 'Neuste', sub: 'Gerade im Kino', icon: '✨' },
		{ key: 'alle', href: '/genres', label: 'Genres', sub: 'Nach Stimmung durchschauen', icon: '🎭' }
	]);
</script>

<section class="hero">
	<h1>Was steht heute an?</h1>
	<p class="muted">Lass dich inspirieren. Finde und entdecke Filme. Wie es früher beim Fehrnsehschauen war </p>
	<div class="search-wrap"><SearchBar /></div>
</section>

<div class="layout">
	{#snippet tileList(/** @type {Record<string, any> | null} */ images)}
		{#each tiles as t (t.key)}
			<ImageTile href={t.href} label={t.label} sub={t.sub} icon={t.icon} image={images?.[t.key]} ratio="2 / 1" reveal />
		{/each}
	{/snippet}

	<aside class="tiles" aria-label="Kategorien">
		{#await data.tileImages}
			{@render tileList(null)}
		{:then images}
			{@render tileList(images)}
		{:catch}
			{@render tileList(null)}
		{/await}
	</aside>

	<div class="content">
		<section>
			<h2 class="section-title">
				Heutige Auswahl <span class="pill">{today}</span>
			</h2>
			<ol class="picks">
				{#each data.picks as movie (movie.id)}
					<li class="slot">
						<div class="slot-head">
							<span class="genre">{movie.genre}</span>
						</div>
						<MovieCard {movie} />
					</li>
				{/each}
			</ol>
		</section>

		<section class="map-section">
			<h2 class="section-title">Film-Map</h2>
			<p class="muted lead">
				Filme, die Fans von <strong>{data.picks[0]?.title}</strong> auch mögen – je näher, desto ähnlicher.
			</p>
			{#await data.map}
				<div class="map-skeleton glass">Map wird geladen …</div>
			{:then map}
				{#if map}<MovieMap data={map} searchable />{/if}
			{:catch}
				<div class="map-skeleton glass">Map konnte nicht geladen werden.</div>
			{/await}
		</section>
	</div>
</div>

<style>
	.hero {
		text-align: center;
		padding: 2rem 0 3rem;
	}

	.hero h1 {
		font-size: clamp(2.2rem, 5vw, 3.5rem);
		font-weight: 700;
		background: linear-gradient(180deg, #fff 30%, #9fb7d6);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.hero p {
		margin: 0.75rem 0 2rem;
		font-size: 1.1rem;
	}

	.search-wrap {
		max-width: 640px;
		margin-inline: auto;
	}

	/* Kacheln rechts, Inhalt in der Mitte. Für Kacheln links: "tiles content" tauschen. */
	.layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 260px;
		grid-template-areas: 'content tiles';
		gap: 2rem;
		align-items: start;
	}

	.content {
		grid-area: content;
		display: flex;
		flex-direction: column;
		gap: 3rem;
	}

	.tiles {
		grid-area: tiles;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		position: sticky;
		top: 88px;
	}

	.picks {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.slot {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	/* Programmzeile über dem Poster: Sendezeit + Genre ("Sender") */
	.slot-head {
		display: flex;
		align-items: baseline;
		gap: 0.5rem;
		padding-bottom: 0.45rem;
		border-bottom: 1px solid var(--glass-border);
	}

	.slot-head time {
		font-weight: 700;
		font-variant-numeric: tabular-nums;
		letter-spacing: -0.01em;
	}

	.genre {
		font-size: 0.75rem;
		color: var(--text-dim);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	/* 20:15 = Primetime, wie im TV hervorgehoben */
	.prime .slot-head {
		border-bottom-color: var(--accent);
	}

	.prime .slot-head time {
		color: var(--accent);
	}

	.lead {
		margin: -0.5rem 0 1rem;
	}

	.map-skeleton {
		height: 420px;
		display: grid;
		place-items: center;
		color: var(--text-dim);
	}

	@media (max-width: 900px) {
		.layout {
			grid-template-columns: 1fr;
			grid-template-areas: 'tiles' 'content';
		}
		.tiles {
			position: static;
			display: grid;
			grid-auto-flow: column;
			grid-auto-columns: minmax(220px, 1fr);
			overflow-x: auto;
			padding-bottom: 0.5rem;
		}
	}

	/* Schmal: Programm seitlich wischen statt 5 winzige Poster */
	@media (max-width: 720px) {
		.picks {
			grid-template-columns: none;
			grid-auto-flow: column;
			grid-auto-columns: 42%;
			overflow-x: auto;
			scroll-snap-type: x mandatory;
			padding-bottom: 0.5rem;
		}
		.slot {
			scroll-snap-align: start;
		}
	}
</style>
