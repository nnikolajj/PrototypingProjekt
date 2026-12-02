<script>
	import { afterNavigate } from '$app/navigation';

	/** @type {{ label: string, icon?: string, children: import('svelte').Snippet }} */
	let { label, icon = '☰', children } = $props();

	let open = $state(false);
	/** @type {HTMLButtonElement | undefined} */
	let closeBtn = $state();
	/** @type {HTMLButtonElement | undefined} */
	let triggerBtn = $state();
	/** @type {HTMLElement | undefined} */
	let panel = $state();

	afterNavigate(() => (open = false));

	$effect(() => {
		if (open) requestAnimationFrame(() => closeBtn?.focus());
	});

	function close() {
		open = false;
		triggerBtn?.focus();
	}

	/** @param {KeyboardEvent} e */
	function onKeydown(e) {
		if (!open) return;
		if (e.key === 'Escape') return close();
		if (e.key !== 'Tab' || !panel) return;
		const items = /** @type {HTMLElement[]} */ ([...panel.querySelectorAll('a[href], button')]);
		const first = items[0];
		const last = items[items.length - 1];
		if (e.shiftKey && document.activeElement === first) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && document.activeElement === last) {
			e.preventDefault();
			first.focus();
		} else if (!panel.contains(document.activeElement)) {
			e.preventDefault();
			first.focus();
		}
	}
</script>

<svelte:window onkeydown={onKeydown} />

<button bind:this={triggerBtn} class="btn btn-ghost trigger" aria-expanded={open} onclick={() => (open = true)}>
	<span aria-hidden="true">{icon}</span>
	{label}
</button>

<button class="backdrop" class:open tabindex="-1" aria-label="Schliessen" onclick={close}></button>

<aside bind:this={panel} class="panel" class:open aria-label={label} role={open ? 'dialog' : undefined} aria-modal={open ? 'true' : undefined}>
	<div class="panel-head">
		<strong>{label}</strong>
		<button bind:this={closeBtn} class="close" aria-label="Schliessen" onclick={close}>✕</button>
	</div>
	{@render children()}
</aside>

<style>
	.trigger,
	.backdrop,
	.panel-head {
		display: none;
	}

	/* ===== Mobile ===== */
	@media (max-width: 900px) {
		.trigger {
			display: inline-flex;
			gap: 0.5rem;
		}

		.backdrop {
			display: block;
			position: fixed;
			inset: 0;
			z-index: 70;
			border: 0;
			padding: 0;
			background: rgba(0, 0, 0, 0.6);
			opacity: 0;
			pointer-events: none;
			transition: opacity 0.3s;
		}

		.backdrop.open {
			opacity: 1;
			pointer-events: auto;
		}

		.panel {
			position: fixed;
			top: 0;
			bottom: 0;
			left: 0;
			z-index: 71;
			width: min(320px, 85vw);
			padding: 1rem;
			overflow-y: auto;
			background: var(--bg-elev);
			border-right: 1px solid var(--glass-border);
			box-shadow: 20px 0 60px rgba(0, 0, 0, 0.5);
			transform: translateX(-100%);
			visibility: hidden;
			transition:
				transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
				visibility 0.35s;
		}

		.panel.open {
			transform: none;
			visibility: visible;
			transition:
				transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
				visibility 0s;
		}

		.panel-head {
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin-bottom: 1rem;
			font-size: 1.1rem;
		}

		.close {
			width: 36px;
			height: 36px;
			border-radius: 50%;
			border: 1px solid var(--glass-border);
			background: var(--glass);
			color: var(--text);
			cursor: pointer;
		}
	}
</style>
