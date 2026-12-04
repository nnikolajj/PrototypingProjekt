<script>
	/** @type {{ value: number | null, action?: string, disabled?: boolean }} */
	let { value, action, disabled = false } = $props();

	let hover = $state(0);
	const shown = $derived(hover || value || 0);
</script>

{#if action}
	<div class="stars" role="group" aria-label="Deine Bewertung" onpointerleave={() => (hover = 0)}>
		{#each [1, 2, 3, 4, 5] as i (i)}
			<button
				class="star"
				class:on={i <= shown}
				name="sterne"
				value={i}
				formaction={action}
				{disabled}
				aria-label="{i} von 5 Sternen"
				aria-pressed={value === i}
				title={value === i ? 'Bewertung entfernen' : `${i} von 5 Sternen`}
				onpointerenter={() => (hover = i)}
				onfocus={() => (hover = i)}
				onblur={() => (hover = 0)}>★</button
			>
		{/each}
	</div>
{:else if value}
	<span class="stars readonly" aria-label="{value} von 5 Sternen">
		{#each [1, 2, 3, 4, 5] as i (i)}<span class="star" class:on={i <= value} aria-hidden="true">★</span>{/each}
	</span>
{/if}

<style>
	.stars {
		display: inline-flex;
		gap: 0.15rem;
	}

	.star {
		padding: 0.1rem;
		border: 0;
		background: none;
		font-size: 1.6rem;
		line-height: 1;
		color: var(--glass-strong);
		-webkit-text-stroke: 1px var(--text-faint);
		cursor: pointer;
		transition:
			color 0.15s,
			transform 0.15s;
	}

	.star.on {
		color: var(--gold);
		-webkit-text-stroke: 0;
	}

	button.star:hover {
		transform: scale(1.15);
	}

	button.star:disabled {
		cursor: progress;
	}

	.readonly .star {
		font-size: 0.95rem;
		cursor: default;
	}
</style>
