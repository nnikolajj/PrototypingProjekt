<script>
	import SearchBar from '#lib/components/SearchBar.svelte';
	import MovieGrid from '#lib/components/MovieGrid.svelte';
	import PeopleList from '#lib/components/PeopleList.svelte';
	import Breadcrumb from '#lib/components/Breadcrumb.svelte';

	let { data } = $props();
</script>

<svelte:head><title>Suche: {data.q} · Bragirium</title></svelte:head>

<Breadcrumb items={[{ label: 'Startseite', href: '/' }, { label: 'Suche' }]} />
<div class="bar"><SearchBar value={data.q} autofocus={!data.q} /></div>

{#if data.q}
	<h1>Ergebnisse für «{data.q}»</h1>
	{#if data.people.length}
		<section class="people">
			<h2 class="section-title">Personen</h2>
			<PeopleList people={data.people} />
		</section>
	{/if}
	<h2 class="section-title">Filme ({data.movies.length})</h2>
	<MovieGrid movies={data.movies} />
{/if}

<style>
	.bar {
		max-width: 640px;
		margin-bottom: 2.5rem;
	}

	h1 {
		font-size: 1.6rem;
		margin-bottom: 1.75rem;
	}

	.people {
		margin-bottom: 2.5rem;
	}
</style>
