<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import MovieGrid from '#lib/components/MovieGrid.svelte';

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
	<label>
		<span>Genre</span>
		<select name="genre" value={f.genre ?? ''} onchange={submit}>
			<option value="">Alle Genres</option>
			{#each data.genres as g (g.id)}
				<option value={g.id}>{g.name}</option>
			{/each}
		</select>
	</label>

	<label>
		<span>Sterne</span>
		<select name="sterne" value={f.sterne} onchange={submit}>
			{#each data.sterneOptions as n}
				<option value={n}>{n ? `ab ${n} ★` : 'Alle'}</option>
			{/each}
		</select>
	</label>

	<label>
		<span>Reviews</span>
		<select name="reviews" value={f.reviews} onchange={submit}>
			{#each data.reviewOptions as n}
				<option value={n}>{reviewLabel(n)}</option>
			{/each}
		</select>
	</label>

	<label>
		<span>Sortieren</span>
		<select name="sort" value={f.sort} onchange={submit}>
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

	<nav class="pager">
		{#if f.page > 1}
			<a class="btn btn-ghost" href={pageHref(f.page - 1)}>‹ Zurück</a>
		{/if}
		<span class="muted">Seite {f.page} von {data.totalPages}</span>
		{#if f.page < data.totalPages}
			<a class="btn btn-ghost" href={pageHref(f.page + 1)}>Weiter ›</a>
		{/if}
	</nav>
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

	label {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: 0.8rem;
		color: var(--text-dim);
	}

	select {
		font: inherit;
		font-size: 0.95rem;
		color: var(--text);
		background: rgba(0, 0, 0, 0.3);
		border: 1px solid var(--glass-border);
		border-radius: var(--radius-sm);
		padding: 0.6rem 0.8rem;
		cursor: pointer;
		transition:
			border-color 0.2s,
			box-shadow 0.2s;
	}

	select:focus-visible {
		outline: none;
		border-color: var(--accent);
		box-shadow: 0 0 0 4px var(--accent-soft);
	}

	option {
		background: #14171f;
	}

	.count {
		font-size: 0.85rem;
		margin: 0 0 1.5rem;
	}

	.pager {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		margin-top: 3rem;
	}

	.empty {
		text-align: center;
		padding: 3rem 0;
	}

	.credit {
		font-size: 0.75rem;
		text-align: center;
		margin-top: 2rem;
	}

	@media (max-width: 700px) {
		.filters {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
