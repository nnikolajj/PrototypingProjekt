<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import MovieGrid from '#lib/components/MovieGrid.svelte';
	import Pager from '#lib/components/Pager.svelte';

	let { data } = $props();
	const f = $derived(data.filter);

	const sorts = [
		{ value: 'beliebt', label: 'Beliebtheit' },
		{ value: 'bewertung', label: 'Bewertung' },
		{ value: 'neuste', label: 'Neuste' }
	];

	/** @param {number} n */
	const reviewLabel = (n) => (n ? `ab ${n.toLocaleString('de-CH')}` : 'egal');

	/** Link mit den aktuellen Filtern, nur die Seite ändert sich. @param {number} seite */
	function pageHref(seite) {
		const q = new URLSearchParams();
		if (f.genre) q.set('genre', String(f.genre));
		if (f.sterne) q.set('sterne', String(f.sterne));
		if (f.reviews) q.set('reviews', String(f.reviews));
		if (f.sort !== 'beliebt') q.set('sort', f.sort);
		if (seite > 1) q.set('seite', String(seite));
		const s = q.toString();
		return s ? `?${s}` : '?';
	}

	/** Bei jeder Änderung sofort filtern (ohne Absenden-Button). @param {Event} e */
	const submit = (e) => /** @type {HTMLSelectElement} */ (e.currentTarget).form?.requestSubmit();
</script>

<svelte:head><title>Gratis · Bragirium</title></svelte:head>

<PageHeader
	title="Gratis"
	subtitle="Filme, die du in der Schweiz legal und kostenlos schauen kannst."
	crumbs={[{ label: 'Startseite', href: '/' }, { label: 'Gratis' }]}
/>

<form class="filters glass" method="GET">
	<label class="field">
		<span>Genre</span>
		<select class="select" name="genre" value={f.genre ?? ''} onchange={submit}>
			<option value="">Alle Genres</option>
			{#each data.genres as g (g.id)}
				<option value={g.id}>{g.name}</option>
			{/each}
		</select>
	</label>

	<label class="field">
		<span>Sterne</span>
		<select class="select" name="sterne" value={f.sterne} onchange={submit}>
			{#each data.sterneOptions as n (n)}
				<option value={n}>{n ? `ab ${n} ★` : 'Alle'}</option>
			{/each}
		</select>
	</label>

	<label class="field">
		<span>Reviews</span>
		<select class="select" name="reviews" value={f.reviews} onchange={submit}>
			{#each data.reviewOptions as n (n)}
				<option value={n}>{reviewLabel(n)}</option>
			{/each}
		</select>
	</label>

	<label class="field">
		<span>Sortieren</span>
		<select class="select" name="sort" value={f.sort} onchange={submit}>
			{#each sorts as s (s.value)}
				<option value={s.value}>{s.label}</option>
			{/each}
		</select>
	</label>

	<noscript><button class="btn btn-primary">Filtern</button></noscript>
</form>

<p class="count muted">
	{data.total.toLocaleString('de-CH')} Filme
	{#if f.sort === 'bewertung' && f.reviews < 50}· nach Bewertung nur Filme mit mindestens 50 Reviews{/if}
</p>

{#if data.movies.length}
	<MovieGrid movies={data.movies} />

	<Pager page={f.page} totalPages={data.totalPages} href={pageHref} />
{:else}
	<p class="empty muted">Keine Gratis-Filme mit diesen Filtern gefunden.</p>
{/if}

<p class="credit muted">Verfügbarkeit von JustWatch via TMDB (Region Schweiz, gratis oder mit Werbung).</p>

<style>
	.filters {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1rem;
		padding: 1rem 1.25rem;
		margin-bottom: 1rem;
	}

	.count {
		font-size: 0.85rem;
		margin: 0 0 1.5rem;
	}

	.empty {
		text-align: center;
		padding: 3rem 0;
	}

	.credit {
		text-align: center;
		margin-top: 2rem;
	}

	@media (max-width: 700px) {
		.filters {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
