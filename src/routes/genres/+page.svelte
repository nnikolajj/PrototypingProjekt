<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import ImageTile from '#lib/components/ImageTile.svelte';

	let { data } = $props();
</script>

<svelte:head><title>Genres · Bragirium</title></svelte:head>

<PageHeader
	title="Genres"
	subtitle="Wähle eine Stimmung."
	crumbs={[{ label: 'Startseite', href: '/' }, { label: 'Genres' }]}
/>

{#snippet grid(/** @type {Record<number, string | null> | null} */ images)}
	<div class="grid">
		{#each data.genres as g (g.id)}
			<ImageTile href="/genres/{g.id}" label={g.name} image={images?.[g.id]} />
		{/each}
	</div>
{/snippet}

{#await data.images}
	{@render grid(null)}
{:then images}
	{@render grid(images.genres)}
{:catch}
	{@render grid(null)}
{/await}

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
		gap: 1.25rem;
	}
</style>
