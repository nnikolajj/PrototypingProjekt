<script>
	/** @type {{ page: number, totalPages: number, href?: (page: number) => string }} */
	let { page, totalPages, href = (p) => `?seite=${p}` } = $props();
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
