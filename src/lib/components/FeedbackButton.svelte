<script>
	import { tick } from 'svelte';
	import FeedbackForm from './FeedbackForm.svelte';

	let open = $state(false);
	/** @type {HTMLElement | undefined} */
	let panel = $state();
	/** @type {HTMLButtonElement | undefined} */
	let button = $state();

	async function toggle() {
		open = !open;
		await tick();
		if (open) panel?.querySelector('input')?.focus();
		else button?.focus();
	}
</script>

<svelte:window onkeydown={(e) => open && e.key === 'Escape' && toggle()} />

<div class="feedback">
	<!-- Nur versteckt statt entfernt, damit ein angefangener Text erhalten bleibt -->
	<section class="panel" id="feedback-panel" aria-labelledby="feedback-title" hidden={!open} bind:this={panel}>
		<h2 id="feedback-title">Problem melden</h2>
		<FeedbackForm />
	</section>
	<button
		class="round"
		bind:this={button}
		onclick={toggle}
		aria-expanded={open}
		aria-controls="feedback-panel"
		aria-label={open ? 'Formular schliessen' : 'Problem melden'}
		title={open ? 'Schliessen' : 'Problem melden'}
	>
		{#if open}
			✕
		{:else}
			<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
				<path
					d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
					stroke="currentColor"
					stroke-width="1.8"
					stroke-linejoin="round"
				/>
				<path d="M12 7.5v3.5M12 13.6v.1" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
			</svg>
		{/if}
	</button>
</div>

<style>
	.feedback {
		position: fixed;
		right: 1.25rem;
		bottom: 1.25rem;
		z-index: 60;
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 0.75rem;
		pointer-events: none;
	}

	.feedback > * {
		pointer-events: auto;
	}

	.round {
		display: grid;
		place-items: center;
		width: 54px;
		height: 54px;
		border: 0;
		border-radius: 50%;
		background: var(--accent);
		color: white;
		font: inherit;
		font-size: 1.2rem;
		cursor: pointer;
		box-shadow: 0 6px 24px var(--accent-glow);
		transition: transform 0.15s;
	}

	.round:hover {
		transform: scale(1.06);
	}

	.panel {
		width: min(360px, calc(100vw - 2.5rem));
		max-height: calc(100dvh - 180px);
		overflow-y: auto;
		padding: 1.25rem;
		border: 1px solid var(--glass-border);
		border-radius: var(--radius);
		background: var(--bg-elev);
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
	}

	h2 {
		margin-bottom: 1rem;
		font-size: 1.15rem;
	}
</style>
