<script>
	import { page as current } from '$app/state';

	/** @type {{ page: number, totalPages: number }} */
	let { page, totalPages } = $props();

	/** Die übrigen Angaben in der URL (z.B. Filter) bleiben erhalten. @param {number} n */
	function href(n) {
		const q = new URLSearchParams(current.url.search);
		q.delete('seite');
		if (n > 1) q.set('seite', String(n));
		return `?${q}`;
	}
</script>

<nav class="pager" aria-label="Seiten">
	{#if page > 1}
		<a class="btn btn-ghost" href={href(page - 1)}>‹ Zurück</a>
	{/if}
	<span class="muted">Seite {page} von {totalPages}</span>
	{#if page < totalPages}
		<a class="btn btn-ghost" href={href(page + 1)}>Weiter ›</a>
	{/if}
</nav>

<style>
	.pager {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		margin-top: 3rem;
	}
</style>
