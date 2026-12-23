<script>
	import Avatar from '#lib/components/Avatar.svelte';
	import MovieGrid from '#lib/components/MovieGrid.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import SegmentedControl from '#lib/components/SegmentedControl.svelte';
	import { img } from '#lib/tmdb-image.js';

	let { data } = $props();
	const p = $derived(data.person);

	let section = $derived(p.sections[0]?.value ?? '');
	const movies = $derived(p.sections.find((s) => s.value === section)?.movies ?? []);
	const options = $derived(p.sections.map((s) => ({ value: s.value, label: `${s.label} (${s.movies.length})` })));

	/** @param {string} d */
	const date = (d) => new Date(d).toLocaleDateString('de-CH');
	const life = $derived(
		[p.birthday && `* ${date(p.birthday)}`, p.birthplace, p.deathday && `† ${date(p.deathday)}`]
			.filter(Boolean)
			.join(' · ')
	);
</script>

<svelte:head><title>{p.name} · Bragirium</title></svelte:head>

<div class="top">
	<Avatar url={img(p.profile, 'w342')} name={p.name} size={140} />
	<div class="info">
		<PageHeader title={p.name} subtitle={life} crumbs={[{ label: 'Startseite', href: '/' }, { label: p.name }]} />
		{#if p.biography}
			<details>
				<summary>Biografie</summary>
				<p class="bio">{p.biography}</p>
			</details>
		{/if}
	</div>
</div>

{#if options.length > 1}
	<div class="sections">
		<SegmentedControl {options} bind:value={section} name="bereich" label="Filme als" />
	</div>
{:else if options.length}
	<h2 class="section-title">{options[0].label}</h2>
{/if}
<MovieGrid {movies} />

<style>
	.top {
		display: flex;
		align-items: center;
		gap: 2rem;
		margin-bottom: 2.5rem;
	}

	.info {
		min-width: 0;
		max-width: 760px;
	}

	.info :global(h1 + p) {
		margin-bottom: 0.75rem;
	}

	summary {
		font-weight: 600;
		cursor: pointer;
	}

	.bio {
		margin: 0.75rem 0 0;
		line-height: 1.6;
		color: var(--text-dim);
		white-space: pre-line;
	}

	.sections {
		max-width: 520px;
		margin-bottom: 1.75rem;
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
