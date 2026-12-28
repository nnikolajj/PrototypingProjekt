<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import MovieGrid from '#lib/components/MovieGrid.svelte';
	import MovieFilters from '#lib/components/MovieFilters.svelte';
	import Pager from '#lib/components/Pager.svelte';

	let { data } = $props();
</script>

<svelte:head><title>Gratis · Bragirium</title></svelte:head>

<PageHeader
	title="Gratis"
	subtitle="Filme, die du in der Schweiz legal und kostenlos schauen kannst."
	crumbs={[{ label: 'Startseite', href: '/' }, { label: 'Gratis' }]}
/>

<MovieFilters filter={data.filter} options={data.options} genres={data.genres} total={data.total} />

{#if data.movies.length}
	<MovieGrid movies={data.movies} />

	<Pager page={data.filter.page} totalPages={data.totalPages} />
{:else}
	<p class="empty-state muted">Keine Gratis-Filme mit diesen Filtern gefunden.</p>
{/if}

<p class="credit muted">Verfügbarkeit von JustWatch via TMDB (Region Schweiz, gratis oder mit Werbung).</p>

<style>
	.credit {
		text-align: center;
		margin-top: 2rem;
	}
</style>
