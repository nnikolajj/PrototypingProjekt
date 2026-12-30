<script>
	import Breadcrumb from '#lib/components/Breadcrumb.svelte';
	import MovieGrid from '#lib/components/MovieGrid.svelte';
	import PeopleList from '#lib/components/PeopleList.svelte';
	import MovieMap from '#lib/components/MovieMap.svelte';
	import SegmentedControl from '#lib/components/SegmentedControl.svelte';
	import StarRating from '#lib/components/StarRating.svelte';
	import { enhance } from '$app/forms';
	import { img } from '#lib/tmdb-image.js';

	let { data, form } = $props();

	const watched = $derived(!!data.status?.watched_at);
	const listed = $derived(!!data.status?.on_watchlist);
	let saving = $state(false);

	/** @type {import('$app/forms').SubmitFunction} */
	const submitList = () => {
		saving = true;
		return async ({ update }) => {
			await update({ reset: false });
			saving = false;
		};
	};
	const m = $derived(data.movie);
	const genre = $derived(m.genres[0]);
	// Friends und Admins dürfen alles schauen; normale User nur Gratis-Filme.
	const canWatchAll = $derived(!!data.user && ['friend', 'admin'].includes(data.user.role));
	const isUser = $derived(!!data.user && !canWatchAll);

	const versions = $derived([
		{
			value: 'free',
			label: 'Free',
			disabled: !data.gratisLink,
			title: data.gratisLink ? '' : 'Dieser Film ist nicht gratis verfügbar'
		},
		{ value: 'de', label: 'DE' },
		{
			value: 'en',
			label: 'EN',
			disabled: !data.enLink,
			title: data.enLink ? '' : 'Keine englische Version verfügbar'
		}
	]);
	let version = $state('de');

	const watchHref = $derived.by(() => {
		const ziel = `/film/${m.id}/anschauen`;
		return data.user ? ziel : `/login?weiter=${encodeURIComponent(ziel)}`;
	});

	const p = $derived(m.providers);
	const groups = $derived(
		p
			? [
					{ label: 'Gratis', items: p.free },
					{ label: 'Im Abo', items: p.flatrate },
					{ label: 'Leihen', items: p.rent },
					{ label: 'Kaufen', items: p.buy }
				].filter((g) => g.items.length)
			: []
	);

	const CAST_SHORT = 8;
	let allCast = $state(false);

	// Film-Map: wird erst beim Aufklappen geladen (spart ~17 TMDB-Anfragen pro Seitenaufruf)
	let mapOpen = $state(false);
	/** @type {Promise<any> | null} */
	let mapData = $state(null);

	/** @param {Event & { currentTarget: HTMLDetailsElement }} e */
	function toggleMap(e) {
		mapOpen = e.currentTarget.open;
		if (mapOpen && !mapData) {
			mapData = fetch(`/api/map/${m.id}`).then((r) => {
				if (!r.ok) throw new Error('Map konnte nicht geladen werden');
				return r.json();
			});
		}
	}

	// Beim Wechsel zu einem anderen Film wieder zuklappen
	$effect.pre(() => {
		// eslint-disable-next-line @typescript-eslint/no-unused-expressions -- löst den Effekt aus
		m.id;
		mapOpen = false;
		mapData = null;
		allCast = false;
	});

	/** @param {number} min */
	const runtime = (min) => (min ? `${Math.floor(min / 60)} h ${min % 60} min` : null);
</script>

{#snippet people(/** @type {{ id: number, name: string }[]} */ list)}
	{#each list as p, i (p.id)}{i > 0 ? ', ' : ''}<a class="person-link" href="/person/{p.id}">{p.name}</a>{/each}
{/snippet}

<svelte:head><title>{m.title} · Bragirium</title></svelte:head>

{#if m.backdrop}
	<div class="backdrop" style="background-image: url({img(m.backdrop, 'w1280')})"></div>
{/if}

<Breadcrumb
	items={[
		{ label: 'Startseite', href: '/' },
		...(genre ? [{ label: genre.name, href: `/genres/${genre.id}` }] : []),
		{ label: m.title }
	]}
/>

<div class="main">
	<div class="head">
		<h1 class="title">{m.title}</h1>
		{#if m.tagline}<p class="tagline">{m.tagline}</p>{/if}
	</div>

	<div class="poster">
		{#if m.poster}
			<img src={img(m.poster, 'w500')} alt="Poster: {m.title}" />
		{/if}
		<div class="mine">
			{#if data.user}
				<form method="POST" use:enhance={submitList}>
					<div class="btn-group" role="group" aria-label="Meine Listen">
						<button formaction="?/gesehen" class:on={watched} aria-pressed={watched} disabled={saving}>
							<span aria-hidden="true">{watched ? '✓' : '○'}</span> Gesehen
						</button>
						<button formaction="?/merken" class:on={listed} aria-pressed={listed} disabled={saving}>
							<span aria-hidden="true">{listed ? '★' : '☆'}</span> Merkliste
						</button>
					</div>
					{#if watched}
						<div class="mine-rating">
							<span class="muted">Deine Bewertung</span>
							<StarRating value={data.status?.rating ?? null} action="?/bewerten" disabled={saving} />
						</div>
					{/if}
				</form>
				{#if form?.message}<p class="error-text" role="alert">{form.message}</p>{/if}
			{:else}
				<a class="btn btn-ghost btn-sm login" href="/login?weiter=/film/{m.id}">Anmelden, um Filme zu merken</a>
			{/if}
		</div>
	</div>

	<section class="infos glass">
		<h2 class="section-title">Infos</h2>
		<dl>
			{#if m.releaseDate}
				<dt>Erschienen</dt>
				<dd>{new Date(m.releaseDate).toLocaleDateString('de-CH')}</dd>
			{/if}
			{#if m.runtime}<dt>Dauer</dt><dd>{runtime(m.runtime)}</dd>{/if}
			{#if m.directors.length}<dt>Regie</dt><dd>{@render people(m.directors)}</dd>{/if}
			{#if m.writers.length}<dt>Drehbuch</dt><dd>{@render people(m.writers)}</dd>{/if}
			<dt>Bewertung</dt>
			<dd><span class="star">★</span> {m.rating.toFixed(1)} <span class="muted">({m.voteCount} Stimmen)</span></dd>
			<dt>Genres</dt>
			<dd class="chips">
				{#each m.genres as g (g.id)}<a class="pill" href="/genres/{g.id}">{g.name}</a>{/each}
			</dd>
		</dl>
		{#if m.overview}<p class="overview">{m.overview}</p>{/if}

	</section>

	<section class="trailer">
		<h2 class="section-title">Trailer</h2>
		<div class="video glass">
			{#if m.trailerKey}
				<iframe
					src="https://www.youtube-nocookie.com/embed/{m.trailerKey}"
					title="Trailer: {m.title}"
					allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
					allowfullscreen
				></iframe>
			{:else}
				<div class="no-video muted">Kein Trailer verfügbar</div>
			{/if}
		</div>
		{#if isUser && data.gratisLink}
			<a href={data.gratisLink} target="_blank" rel="noopener noreferrer" class="btn btn-primary watch">
				▶ Gratis anschauen <span aria-hidden="true">↗</span>
			</a>
			<p class="watch-note">Gratis bei Streaming-Anbietern (Übersicht von TMDB).</p>

		{:else if data.enLink && version === 'en'}
				<a
			class="btn btn-primary watch"
			href={data.enLink}
			target="_blank"
			rel="noreferrer"
		>
			▶ Auf Englisch schauen <span aria-hidden="true">↗</span>
		</a>
		{:else if isUser && version === 'de'}
			<button class="btn btn-primary watch" disabled aria-describedby="watch-note">
				▶ Anschauen <span aria-hidden="true">☆</span>
			</button>
		{:else if canWatchAll && version === 'free' && data.gratisLink}
			<a href={data.gratisLink} target="_blank" rel="noopener noreferrer" class="btn btn-primary watch">
				▶ Gratis anschauen <span aria-hidden="true">↗</span>
			</a>

		{:else}
			<a href={watchHref} class="btn btn-primary watch" data-sveltekit-preload-data="off">▶ Anschauen <span aria-hidden="true">☆</span></a>
		{/if}

		{#if canWatchAll}
			<div class="versions">
				<SegmentedControl options={versions} bind:value={version} name="version" label="Version" />
			</div>
		{/if}
		<div class="where glass">
			<h2 class="section-title">Wo kann ich den Film sonst noch schauen?</h2>
			{#if groups.length}
				{#each groups as g (g.label)}
					<div class="group">
						<span class="label muted">{g.label}</span>
						<div class="logos">
							{#each g.items as prov (prov.provider_id)}
								<a href={p?.link} target="_blank" rel="noreferrer" class="prov" title={prov.provider_name}>
									<img src={img(prov.logo_path, 'w92')} alt={prov.provider_name} />
								</a>
							{/each}
						</div>
					</div>
				{/each}
				<p class="credit muted">Streaming-Daten von JustWatch via TMDB (Region Schweiz).</p>
			{:else}
				<p class="muted">Aktuell bei keinem Anbieter in der Schweiz verfügbar.</p>
			{/if}
		</div>
		{#if data.adminLink}
			<a class="btn btn-ghost admin-link" href={data.adminLink.href}>{data.adminLink.label}</a>
		{/if}
	</section>
</div>

{#if m.cast.length}
	<section class="block">
		<h2 class="section-title">Besetzung</h2>
		<PeopleList people={allCast ? m.cast : m.cast.slice(0, CAST_SHORT)} />
		{#if m.cast.length > CAST_SHORT}
			<button class="btn btn-ghost btn-sm more" aria-expanded={allCast} onclick={() => (allCast = !allCast)}>
				{allCast ? 'Weniger anzeigen' : 'Mehr Besetzung anzeigen'}
			</button>
		{/if}
	</section>
{/if}

<details class="map-panel" open={mapOpen} ontoggle={toggleMap}>
	<summary>
		<span class="map-icon" aria-hidden="true">
			<svg width="18" height="18" viewBox="0 0 24 24" fill="none">
				<circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8" />
				<circle cx="4.5" cy="6" r="2" stroke="currentColor" stroke-width="1.6" />
				<circle cx="19.5" cy="7" r="2" stroke="currentColor" stroke-width="1.6" />
				<circle cx="18" cy="19" r="2" stroke="currentColor" stroke-width="1.6" />
				<path d="M6.3 7.1 9.5 10M17.8 8.2l-3.4 2.5M16.6 17.5l-2.5-3.2" stroke="currentColor" stroke-width="1.6" />
			</svg>
		</span>
		<span class="map-text">
			<strong>Film-Map</strong>
			<small>Entdecke, was mit „{m.title}“ verwandt ist – je näher, desto ähnlicher</small>
		</span>
		<span class="chev" aria-hidden="true">›</span>
	</summary>
	<div class="map-body">
		{#if mapData}
			{#await mapData}
				<div class="map-skeleton glass">Map wird geladen …</div>
			{:then map}
				<MovieMap data={map} />
			{:catch}
				<div class="map-skeleton glass">Map konnte nicht geladen werden.</div>
			{/await}
		{/if}
	</div>
</details>

{#if m.recommendations.length}
	<section class="block">
		<h2 class="section-title">Das könnte dir auch gefallen</h2>
		<MovieGrid movies={m.recommendations} />
	</section>
{/if}

<style>
	.backdrop {
		position: fixed;
		inset: 0;
		z-index: -1;
		background-size: cover;
		background-position: center top;
		opacity: 0.18;
		mask-image: linear-gradient(to bottom, black 0%, transparent 75%);
		-webkit-mask-image: linear-gradient(to bottom, black 0%, transparent 75%);
		filter: blur(2px);
	}

	.title {
		font-size: clamp(2.2rem, 5vw, 3.4rem);
		font-weight: 700;
	}

	.tagline {
		color: var(--text-dim);
		font-style: italic;
		margin: 0.4rem 0 0;
	}

	.main {
		display: grid;
		grid-template-columns: 260px minmax(0, 1fr) minmax(0, 1.2fr);
		grid-template-areas:
			'head head head'
			'poster infos trailer';
		gap: 1.75rem;
		align-items: start;
	}

	.head {
		grid-area: head;
	}

	.poster {
		grid-area: poster;
	}

	.infos {
		grid-area: infos;
	}

	.trailer {
		grid-area: trailer;
	}

	.poster img {
		width: 100%;
		border-radius: var(--radius);
		border: 1px solid var(--glass-border);
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
	}

	.infos {
		padding: 1.5rem;
	}

	dl {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.6rem 1rem;
		margin: 0;
		font-size: 0.92rem;
	}

	dt {
		color: var(--text-dim);
	}

	dd {
		margin: 0;
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.star {
		color: #ffd60a;
	}

	.overview {
		line-height: 1.6;
		margin: 1.25rem 0 0;
		color: #d4d4d8;
	}

	.mine {
		margin-top: 1rem;
	}

	.mine-rating {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.25rem;
		margin-top: 0.85rem;
		font-size: 0.85rem;
	}

	.mine .error-text {
		margin: 0.5rem 0 0;
		font-size: 0.85rem;
	}

	.login {
		width: 100%;
	}

	.video {
		aspect-ratio: 16 / 9;
		overflow: hidden;
		padding: 0;
	}

	iframe {
		width: 100%;
		height: 100%;
		border: 0;
		display: block;
	}

	.no-video {
		height: 100%;
		display: grid;
		place-items: center;
	}

	.watch {
		width: 100%;
		margin-top: 1.25rem;
		padding-block: 1rem;
		font-size: 1.05rem;
	}

	.watch:disabled {
		opacity: 0.45;
		cursor: not-allowed;
		box-shadow: none;
		filter: saturate(0.4);
	}

	.watch:disabled:hover {
		background: var(--accent);
		transform: none;
	}

	.watch-note {
		margin: 0.65rem 0 0;
		font-size: 0.85rem;
		color: var(--text-dim);
		text-align: center;
	}

	.versions {
		margin-top: 0.75rem;
	}

	.where {
		margin-top: 1.25rem;
		padding: 1.25rem;
	}

	.group {
		display: flex;
		align-items: center;
		gap: 1rem;
		margin-bottom: 1rem;
	}

	.label {
		flex: 0 0 70px;
		font-size: 0.85rem;
	}

	.logos {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}

	.prov img {
		width: 48px;
		height: 48px;
		border-radius: 12px;
		transition: transform 0.2s;
	}

	.prov:hover img {
		transform: scale(1.08);
	}

	.credit {
		margin: 0.5rem 0 0;
	}

	.admin-link {
		width: 100%;
		margin-top: 0.75rem;
	}

	.block {
		margin-top: 3.5rem;
	}

	/* Aufklappbare Map im Glass-Stil */
	.map-panel {
		margin-top: 3.5rem;
		border-radius: var(--radius);
		background: var(--glass);
		border: 1px solid var(--glass-border);
		backdrop-filter: var(--blur);
		-webkit-backdrop-filter: var(--blur);
		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
		overflow: hidden;
	}

	summary {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		padding: 1rem 1.25rem;
		cursor: pointer;
		list-style: none;
		transition: background 0.2s;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary:hover {
		background: rgba(255, 255, 255, 0.04);
	}

	.map-icon {
		width: 40px;
		height: 40px;
		border-radius: 12px;
		display: grid;
		place-items: center;
		flex-shrink: 0;
		color: #6cb6ff;
		background: var(--accent-soft);
	}

	.map-text {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}

	.map-text small {
		color: var(--text-dim);
		font-size: 0.82rem;
	}

	.chev {
		font-size: 1.5rem;
		color: var(--text-faint);
		transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.map-panel[open] .chev {
		transform: rotate(90deg);
	}

	.map-body {
		padding: 0 0.75rem 0.75rem;
	}

	.map-panel[open] .map-body {
		animation: reveal 0.35s cubic-bezier(0.22, 1, 0.36, 1);
	}

	@keyframes reveal {
		from {
			opacity: 0;
			transform: translateY(-6px);
		}
	}

	.map-skeleton {
		height: 440px;
		display: grid;
		place-items: center;
		color: var(--text-dim);
	}

	.person-link {
		text-decoration: underline;
		text-decoration-color: var(--text-faint);
		text-underline-offset: 3px;
	}

	.person-link:hover {
		text-decoration-color: currentColor;
	}

	.more {
		margin-top: 1.25rem;
	}

	/* ===== Mobile ===== */
	@media (max-width: 1000px) {
		.main {
			grid-template-columns: 200px minmax(0, 1fr);
			grid-template-areas:
				'head head'
				'poster infos'
				'trailer trailer';
		}
	}

	@media (max-width: 720px) {
		.main {
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas: 'poster' 'head' 'infos' 'trailer';
			gap: 1.25rem;
		}
		.poster {
			width: min(240px, 70%);
			justify-self: center;
		}
		.head {
			text-align: center;
		}
		.infos {
			padding: 1.15rem;
		}
		.block,
		.map-panel {
			margin-top: 2.25rem;
		}
		.map-skeleton {
			height: 320px;
		}
	}
</style>
