<script>
	import Avatar from '#lib/components/Avatar.svelte';
	import MovieGrid from '#lib/components/MovieGrid.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';

	let { data } = $props();
	const p = $derived(data.profile);
	const since = $derived(
		new Date(p.created_at).toLocaleDateString('de-CH', { month: 'long', year: 'numeric' })
	);
</script>

<svelte:head><title>{p.name} · Bragirium</title></svelte:head>

<div class="top">
	<Avatar url={p.avatar_url} name={p.name} size={110} />
	<div class="info">
		<PageHeader
			title={p.name}
			subtitle="@{p.username} · Dabei seit {since}"
			crumbs={[{ label: 'Startseite', href: '/' }, { label: 'User', href: '/u' }, { label: p.name }]}
		/>
	</div>
</div>

<h2 class="section-title">Top 10</h2>
<MovieGrid movies={data.top} ranked empty="{p.name} hat noch keine Top 10." />

<style>
	.top {
		display: flex;
		align-items: center;
		gap: 1.75rem;
		margin-bottom: 2.5rem;
	}

	.info {
		min-width: 0;
		overflow-wrap: anywhere;
	}

	.info :global(h1 + p) {
		margin-bottom: 0;
	}

	/* ===== Mobile ===== */
	@media (max-width: 720px) {
		.top {
			flex-direction: column;
			align-items: flex-start;
			gap: 1.25rem;
			margin-bottom: 2rem;
		}
	}
</style>
