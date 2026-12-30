<script>
	import { page } from '$app/state';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import MovieFilters from '#lib/components/MovieFilters.svelte';
	import MovieFeed from '#lib/components/MovieFeed.svelte';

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
	gratisFilter
	total={data.total}
/>

{#if data.movies.length}
	{#key page.url.href}
		<MovieFeed movies={data.movies} page={data.filter.page} totalPages={data.totalPages} />
	{/key}
{:else}
	<p class="empty-state muted">Keine Filme mit diesen Filtern gefunden.</p>
{/if}

{#if data.filter.gratis}
	<p class="credit credit-end muted">Verfügbarkeit von JustWatch via TMDB (Region Schweiz, gratis oder mit Werbung).</p>
{/if}
