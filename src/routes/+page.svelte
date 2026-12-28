<script>
	import SearchBar from '#lib/components/SearchBar.svelte';
	import MovieCard from '#lib/components/MovieCard.svelte';
	import MovieMap from '#lib/components/MovieMap.svelte';
	import ImageTile from '#lib/components/ImageTile.svelte';
	import Drawer from '#lib/components/Drawer.svelte';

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

	// Eigene Anfrage: Kacheln und Map zusammen kämen über das Cloudflare-Limit von 50 Anfragen pro Aufruf.
	/** @type {Promise<any> | null} */
	let mapData = $state(null);
	const mapId = $derived(data.picks[0]?.id);
	$effect(() => {
		if (!mapId) return;
		mapData = fetch(`/api/map/${mapId}`).then((r) => {
			if (!r.ok) throw new Error('Map konnte nicht geladen werden');
			return r.json();
		});
	});

	/** @type {HTMLOListElement | undefined} */
	let picksEl = $state();
	let active = $state(0);

	function onPicksScroll() {
		if (!picksEl) return;
		const slots = /** @type {HTMLElement[]} */ ([...picksEl.children]);
		const mitte = picksEl.scrollLeft + picksEl.clientWidth / 2;
		let best = 0;
		slots.forEach((el, i) => {
			const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mitte);
			if (d < Math.abs(slots[best].offsetLeft + slots[best].offsetWidth / 2 - mitte)) best = i;
		});
		active = best;
	}

	/** @param {number} i */
	function goTo(i) {
		const el = /** @type {HTMLElement | undefined} */ (picksEl?.children[i]);
		if (picksEl && el) {
			picksEl.scrollTo({ left: el.offsetLeft - (picksEl.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
		}
	}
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

	<div class="tiles-area">
		<Drawer label="Kategorien">
			<div class="tiles">
				{#await data.tileImages}
					{@render tileList(null)}
				{:then images}
					{@render tileList(images)}
				{:catch}
					{@render tileList(null)}
				{/await}
			</div>
		</Drawer>
	</div>

	<div class="content">
		<section>
			<h2 class="section-title">
				Heutige Auswahl <span class="pill">{today}</span>
			</h2>
			<ol class="picks" bind:this={picksEl} onscroll={onPicksScroll}>
				{#each data.picks as movie, i (movie.id)}
					<li class="slot" class:current={i === active}>
						<div class="slot-head">
							<span class="genre">{movie.genre}</span>
						</div>
						<MovieCard {movie} />
					</li>
				{/each}
			</ol>
			<div class="dots">
				{#each data.picks as movie, i (movie.id)}
					<button
						class:active={i === active}
						aria-label="Zu {movie.title}"
						aria-current={i === active}
						onclick={() => goTo(i)}
					></button>
				{/each}
			</div>
		</section>

		<section class="map-section">
			<h2 class="section-title">Film-Map</h2>
			<p class="muted lead">
				Filme, die Fans von <strong>{data.picks[0]?.title}</strong> auch mögen – je näher, desto ähnlicher.
			</p>
			{#await mapData}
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

	.tiles-area {
		grid-area: tiles;
		position: sticky;
		top: 88px;
	}

	.tiles {
		display: flex;
		flex-direction: column;
		gap: 1rem;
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

	.dots {
		display: none;
	}

	/* ===== Mobile ===== */
	@media (max-width: 900px) {
		.layout {
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas: 'tiles' 'content';
			gap: 1.5rem;
		}
		.tiles-area {
			position: static;
		}
	}

	@media (max-width: 720px) {
		.hero {
			padding: 1rem 0 1.5rem;
		}
		.hero p {
			font-size: 1rem;
			margin-bottom: 1.5rem;
		}
		.content {
			gap: 2rem;
		}
		.picks {
			grid-template-columns: none;
			grid-auto-flow: column;
			grid-auto-columns: 66vw;
			gap: 0;
			overflow-x: auto;
			scroll-snap-type: x mandatory;
			padding-inline: 17vw;
			margin-inline: -1rem;
			scrollbar-width: none;
		}
		.picks::-webkit-scrollbar {
			display: none;
		}
		.slot {
			scroll-snap-align: center;
			transform: scale(0.86);
			opacity: 0.5;
			transition:
				transform 0.3s ease,
				opacity 0.3s ease;
		}
		.slot.current {
			transform: none;
			opacity: 1;
		}
		.dots {
			display: flex;
			justify-content: center;
			gap: 0.5rem;
			margin-top: 1rem;
		}
		.dots button {
			width: 8px;
			height: 8px;
			padding: 0;
			border: 0;
			border-radius: 999px;
			background: var(--glass-border);
			cursor: pointer;
			transition:
				width 0.25s,
				background 0.25s;
		}
		.dots button.active {
			width: 22px;
			background: var(--accent);
		}
		.map-skeleton {
			height: 320px;
		}
	}
</style>
