<script>
	/**
	 * @type {{
	 *   options: { value: string, label: string, disabled?: boolean, title?: string }[],
	 *   value: string,
	 *   name: string,
	 *   label?: string
	 * }}
	 */
	let { options, value = $bindable(), name, label } = $props();
</script>

<div class="segmented" role="radiogroup" aria-label={label} style:--count={options.length}>
	{#each options as o (o.value)}
		<label class:selected={value === o.value} class:disabled={o.disabled} title={o.title}>
			<input type="radio" {name} value={o.value} bind:group={value} disabled={o.disabled} />
			{o.label}
		</label>
	{/each}
</div>

<style>
	.segmented {
		display: grid;
		grid-template-columns: repeat(var(--count), 1fr);
		gap: 3px;
		padding: 3px;
		border-radius: 12px;
		background: rgba(0, 0, 0, 0.3);
		border: 1px solid var(--glass-border);
	}

	label {
		position: relative;
		text-align: center;
		padding: 0.55rem;
		border-radius: 9px;
		font-size: 0.9rem;
		font-weight: 600;
		color: var(--text-dim);
		cursor: pointer;
		transition:
			background 0.2s,
			color 0.2s;
	}

	.selected {
		background: var(--glass-strong);
		color: var(--text);
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
	}

	.disabled {
		opacity: 0.35;
		cursor: not-allowed;
	}

	label:has(input:focus-visible) {
		outline: 2px solid var(--accent);
	}

	input {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}
</style>
