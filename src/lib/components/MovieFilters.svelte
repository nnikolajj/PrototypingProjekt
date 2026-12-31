<script>
	/**
	 * @type {{
	 *   filter: { genre: number, sterne: number, reviews: number, gratis: boolean, sort: string },
	 *   options: { sterne: number[], reviews: number[] },
	 *   genres: { id: number, name: string }[],
	 *   genreKey?: string,
	 *   genreLabel?: string,
	 *   gratisFilter?: boolean,
	 *   total: number
	 * }}
	 */
	let { filter: f, options, genres, genreKey = 'genre', genreLabel = 'Genre', gratisFilter = false, total } = $props();

	const sorts = [
		{ value: 'beliebt', label: 'Beliebtheit' },
		{ value: 'bewertung', label: 'Bewertung' },
		{ value: 'neuste', label: 'Neuste' }
	];

	/** @param {number} n */
	const reviewLabel = (n) => (n ? `ab ${n.toLocaleString('de-CH')}` : 'egal');

	/** Bei jeder Änderung sofort filtern (ohne Absenden-Button). @param {Event} e */
	const submit = (e) => /** @type {HTMLSelectElement} */ (e.currentTarget).form?.requestSubmit();
</script>

<form class="filters glass" class:five={gratisFilter} method="GET">
	<label class="field">
		<span>{genreLabel}</span>
		<select class="select" name={genreKey} value={f.genre || ''} onchange={submit}>
			<option value="">Alle {genreLabel}s</option>
			{#each genres as g (g.id)}
				<option value={g.id}>{g.name}</option>
			{/each}
		</select>
	</label>

	<label class="field">
		<span>Sterne</span>
		<select class="select" name="sterne" value={f.sterne} onchange={submit}>
			{#each options.sterne as n (n)}
				<option value={n}>{n ? `ab ${n} ★` : 'Alle'}</option>
			{/each}
		</select>
	</label>

	<label class="field">
		<span>Reviews</span>
		<select class="select" name="reviews" value={f.reviews} onchange={submit}>
			{#each options.reviews as n (n)}
				<option value={n}>{reviewLabel(n)}</option>
			{/each}
		</select>
	</label>

	{#if gratisFilter}
		<label class="field">
			<span>Verfügbar</span>
			<select class="select" name="gratis" value={f.gratis ? '1' : ''} onchange={submit}>
				<option value="">Alle</option>
				<option value="1">Gratis</option>
			</select>
		</label>
	{/if}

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
	{total.toLocaleString('de-CH')}
	{total === 1 ? 'Film' : 'Filme'}
	{#if f.sort === 'bewertung' && f.reviews < 50}· nach Bewertung nur Filme mit mindestens 50 Reviews{/if}
</p>

<style>
	.filters {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1rem;
		padding: 1rem 1.25rem;
		margin-bottom: 1rem;
	}

	.filters.five {
		grid-template-columns: repeat(5, minmax(0, 1fr));
	}

	.count {
		font-size: 0.85rem;
		margin: 0 0 1.5rem;
	}

	/* ===== Mobile ===== */
	@media (max-width: 720px) {
		.filters,
		.filters.five {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.filters.five .field:first-child {
			grid-column: 1 / -1;
		}
	}
</style>
