<script>
	import { tick } from 'svelte';
	import { enhance } from '$app/forms';
	import { img } from '#lib/tmdb-image.js';
	import MovieCard from './MovieCard.svelte';

	/** @typedef {{ id: number, title: string, poster: string | null, year: string }} Item */

	/** @type {{ top: Item[], watched: Item[], message?: string }} */
	let { top, watched, message } = $props();

	/** @type {Item[]} */
	let order = $derived([...top]);

	let picking = $state(false);
	let saving = $state(false);
	/** @type {HTMLFormElement | undefined} */
	let formEl = $state();

	const candidates = $derived(watched.filter((w) => !order.some((o) => o.id === w.id)));

	async function save() {
		await tick();
		formEl?.requestSubmit();
	}

	/** @param {number} from @param {number} to */
	function move(from, to) {
		if (to < 0 || to >= order.length || from === to) return;
		const next = [...order];
		const [item] = next.splice(from, 1);
		next.splice(to, 0, item);
		order = next;
	}

	/** @param {number} i @param {number} dir */
	function step(i, dir) {
		move(i, i + dir);
		save();
	}

	/** @param {number} i */
	function remove(i) {
		order = order.filter((_, j) => j !== i);
		save();
	}

	/** @param {Item} item */
	function add(item) {
		if (order.length >= 10) return;
		order = [...order, item];
		picking = false;
		save();
	}

	// Ziehen: Maus sofort nach kurzer Bewegung, Touch nach langem Drücken.
	const LONG_PRESS = 300;
	/** @type {{ id: number, el: HTMLElement, pointerId: number, x: number, y: number, touch: boolean, timer?: ReturnType<typeof setTimeout>, startOrder: string } | null} */
	let press = null;
	/** @type {number | null} */
	let dragId = $state(null);
	let draggedAt = 0;

	/** @param {PointerEvent} e @param {Item} item */
	function onDown(e, item) {
		if (e.button !== 0 || /** @type {HTMLElement} */ (e.target).closest('button')) return;
		const touch = e.pointerType !== 'mouse';
		press = {
			id: item.id,
			el: /** @type {HTMLElement} */ (e.currentTarget),
			pointerId: e.pointerId,
			x: e.clientX,
			y: e.clientY,
			touch,
			startOrder: order.map((o) => o.id).join()
		};
		if (touch) press.timer = setTimeout(startDrag, LONG_PRESS);
	}

	function startDrag() {
		if (!press) return;
		dragId = press.id;
		try {
			press.el.setPointerCapture(press.pointerId);
		} catch {
			// Pointer schon losgelassen
		}
		navigator.vibrate?.(15);
	}

	/** @param {PointerEvent} e */
	function onMove(e) {
		if (!press) return;
		const dist = Math.hypot(e.clientX - press.x, e.clientY - press.y);
		if (dragId === null) {
			if (press.touch) {
				if (dist > 8) cancelPress();
				return;
			}
			if (dist < 5) return;
			startDrag();
		}
		const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-top-index]');
		if (!el) return;
		const to = Number(/** @type {HTMLElement} */ (el).dataset.topIndex);
		const from = order.findIndex((o) => o.id === dragId);
		move(from, to);
	}

	function onUp() {
		if (!press) return;
		const changed = order.map((o) => o.id).join() !== press.startOrder;
		const dragged = dragId !== null;
		cancelPress();
		if (dragged) draggedAt = Date.now();
		if (changed) save();
	}

	function cancelPress() {
		clearTimeout(press?.timer);
		press = null;
		dragId = null;
	}

	/** @param {MouseEvent} e */
	function onClickCapture(e) {
		// Klick direkt nach dem Ziehen soll nicht die Filmseite öffnen
		if (Date.now() - draggedAt < 300) {
			e.preventDefault();
			e.stopPropagation();
		}
	}

	/** Verhindert Scrollen, solange auf dem Handy gezogen wird. @param {HTMLElement} node */
	function blockScroll(node) {
		/** @param {TouchEvent} e */
		const handler = (e) => {
			if (dragId !== null) e.preventDefault();
		};
		node.addEventListener('touchmove', handler, { passive: false });
		return { destroy: () => node.removeEventListener('touchmove', handler) };
	}

	/** @type {import('$app/forms').SubmitFunction} */
	const submit = () => {
		saving = true;
		return async ({ update }) => {
			await update({ reset: false });
			saving = false;
		};
	};
</script>

<section class="top">
	<div class="head">
		<h2 class="section-title">Meine Top 10</h2>
		{#if order.length < 10}
			<button type="button" class="btn btn-ghost btn-sm" onclick={() => (picking = !picking)} aria-expanded={picking}>
				{picking ? 'Schliessen' : '+ Hinzufügen'}
			</button>
		{/if}
	</div>

	<form method="POST" action="?/top10" use:enhance={submit} bind:this={formEl}>
		<input type="hidden" name="ids" value={order.map((o) => o.id).join(',')} />
	</form>

	{#if message}<p class="error-text" role="alert">{message}</p>{/if}

	{#if picking}
		<div class="picker glass">
			{#if candidates.length}
				<p class="hint">Wähle einen gesehenen Film:</p>
				<div class="choices">
					{#each candidates as c (c.id)}
						<button type="button" class="choice" onclick={() => add(c)} title={c.title}>
							{#if c.poster}<img src={img(c.poster, 'w185')} alt="" />{:else}<span class="ph">🎬</span>{/if}
							<span class="choice-title">{c.title}</span>
						</button>
					{/each}
				</div>
			{:else}
				<p class="muted">Keine weiteren gesehenen Filme. Markiere Filme auf ihrer Seite als gesehen.</p>
			{/if}
		</div>
	{/if}

	{#if order.length}
		<ol
			class="movie-grid list"
			class:busy={saving}
			use:blockScroll
			onpointermove={onMove}
			onpointerup={onUp}
			onpointercancel={cancelPress}
			onclickcapture={onClickCapture}
		>
			{#each order as item, i (item.id)}
				<li
					class="item"
					class:dragging={dragId === item.id}
					data-top-index={i}
					onpointerdown={(e) => onDown(e, item)}
					oncontextmenu={(e) => press?.touch && e.preventDefault()}
					ondragstart={(e) => e.preventDefault()}
				>
					<MovieCard movie={{ ...item, rating: 0 }} rank={i + 1} />
					<div class="controls">
						<button type="button" class="ctrl" onclick={() => step(i, -1)} disabled={i === 0} aria-label="{item.title} nach oben">↑</button>
						<button type="button" class="ctrl" onclick={() => step(i, 1)} disabled={i === order.length - 1} aria-label="{item.title} nach unten">↓</button>
						<button type="button" class="ctrl" onclick={() => remove(i)} aria-label="{item.title} aus der Top 10 entfernen">✕</button>
					</div>
				</li>
			{/each}
		</ol>
		<p class="hint">Zum Sortieren ziehen, auf dem Handy lange drücken und ziehen.
			<br/>
			 Andere angemeldete User können deine Top 10 sehen.</p>
	
	{:else}
		<p class="muted">Noch leer. Füge deine Lieblingsfilme aus deinen gesehenen Filmen hinzu.</p>
	{/if}
	<p class="hint">
		<a class="others" href="/u">Top 10 von anderen ansehen ›</a>
	</p>
</section>

<style>
	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.head .section-title {
		margin-bottom: 0;
	}

	.top {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.others {
		color: var(--text);
		font-weight: 600;
		white-space: nowrap;
	}

	.others:hover {
		text-decoration: underline;
	}

	.picker {
		padding: 1rem;
	}

	.choices {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
		gap: 0.75rem;
		max-height: 340px;
		overflow-y: auto;
		margin-top: 0.5rem;
	}

	.choice {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		padding: 0;
		border: 0;
		background: none;
		color: var(--text);
		font: inherit;
		font-size: 0.75rem;
		text-align: left;
		cursor: pointer;
	}

	.choice img,
	.ph {
		aspect-ratio: 2 / 3;
		width: 100%;
		object-fit: cover;
		border-radius: var(--radius-sm);
		border: 1px solid var(--glass-border);
		transition: transform 0.15s;
	}

	.choice:hover img {
		transform: scale(1.04);
	}

	.ph {
		display: grid;
		place-items: center;
		font-size: 1.5rem;
		background: var(--bg-elev);
	}

	.choice-title {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.list {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.list.busy {
		cursor: progress;
	}

	.item {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		touch-action: pan-y;
		user-select: none;
		-webkit-user-select: none;
		-webkit-touch-callout: none;
		cursor: grab;
		transition:
			transform 0.15s,
			opacity 0.15s;
	}

	.item.dragging {
		opacity: 0.6;
		transform: scale(1.04);
		cursor: grabbing;
	}

	.item :global(img) {
		pointer-events: none;
	}

	.item.dragging :global(.poster) {
		box-shadow: 0 0 0 2px var(--accent);
	}

	.controls {
		display: flex;
		gap: 0.35rem;
	}

	.ctrl {
		flex: 1;
		padding: 0.3rem 0;
		border: 1px solid var(--glass-border);
		border-radius: 999px;
		background: var(--glass);
		color: var(--text);
		font: inherit;
		font-size: 0.85rem;
		cursor: pointer;
	}

	.ctrl:hover:not(:disabled) {
		background: var(--glass-strong);
	}

	.ctrl:disabled {
		opacity: 0.35;
		cursor: default;
	}

	/* ===== Mobile ===== */
	@media (max-width: 720px) {
		.head {
			flex-wrap: wrap;
		}
	}
</style>
