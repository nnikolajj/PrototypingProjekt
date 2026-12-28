<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import MovieGrid from '#lib/components/MovieGrid.svelte';
	import MovieFilters from '#lib/components/MovieFilters.svelte';
	import Pager from '#lib/components/Pager.svelte';

	let { data } = $props();
</script>

<svelte:head><title>{data.genre.name} · Bragirium</title></svelte:head>

<PageHeader
	title={data.genre.name}
	subtitle="Filme im Genre {data.genre.name}."
	crumbs={[
		{ label: 'Startseite', href: '/' },
		{ label: 'Genres', href: '/genres' },
		{ label: data.genre.name }
	]}
/>

<MovieFilters
	filter={data.filter}
	options={data.options}
	genres={data.subgenres}
	genreKey="subgenre"
	genreLabel="Subgenre"
	total={data.total}
/>

{#if data.movies.length}
	<MovieGrid movies={data.movies} />

	<Pager page={data.filter.page} totalPages={data.totalPages} />
{:else}
	<p class="empty-state muted">Keine Filme mit diesen Filtern gefunden.</p>
{/if}
