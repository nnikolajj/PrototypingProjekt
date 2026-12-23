<script>
	import Avatar from './Avatar.svelte';
	import { img } from '#lib/tmdb-image.js';

	/** @type {{ people: { id: number, name: string, profile: string | null, note?: string }[] }} */
	let { people } = $props();
</script>

<div class="people">
	{#each people as p, i (i)}
		<a class="person" href="/person/{p.id}">
			<Avatar url={img(p.profile, 'w185')} name={p.name} size={84} />
			<strong>{p.name}</strong>
			{#if p.note}<small class="muted">{p.note}</small>{/if}
		</a>
	{/each}
</div>

<style>
	.people {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
		gap: 1.25rem;
	}

	.person {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 0.25rem;
		font-size: 0.85rem;
	}

	.person strong {
		margin-top: 0.35rem;
	}

	.person:hover strong {
		text-decoration: underline;
	}

	/* ===== Mobile ===== */
	@media (max-width: 720px) {
		.people {
			grid-template-columns: none;
			grid-auto-flow: column;
			grid-auto-columns: 96px;
			overflow-x: auto;
			scroll-snap-type: x proximity;
			padding-bottom: 0.5rem;
		}
		.person {
			scroll-snap-align: start;
		}
	}
</style>
