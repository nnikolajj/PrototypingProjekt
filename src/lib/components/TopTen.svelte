<script>
	import { tick } from 'svelte';
	import { flip } from 'svelte/animate';
	import { prefersReducedMotion } from 'svelte/motion';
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

	/** @param {MouseEvent & { currentTarget: HTMLElement }} e @param {number} i @param {number} dir */
	async function step(e, i, dir) {
		const button = e.currentTarget;
		move(i, i + dir);
		await save();
		button.focus(); // Der Fokus geht verloren, wenn die Karte im DOM verschoben wird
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
	// Die Liste wird erst beim Loslassen umsortiert, vorher verschieben sich die Karten nur optisch.
	const LONG_PRESS = 300;
	const GLIDE = $derived(prefersReducedMotion.current ? 0 : 200);
	/** Randzone in px und höchstes Scroll-Tempo in px pro Sekunde */
	const SCROLL_EDGE = 90;
	const SCROLL_SPEED = 900;

	/** @type {HTMLElement | undefined} */
	let listEl = $state();
	/** @type {{ index: number, el: HTMLElement, pointerId: number, touch: boolean, timer?: ReturnType<typeof setTimeout> } | null} */
	let press = null;
	/** @type {{ from: number, to: number, width: number, x: number, y: number, landing: boolean } | null} */
	let drag = $state(null);
	/** Plätze der Karten beim Start, in Seitenkoordinaten @type {{ x: number, y: number, w: number, h: number }[]} */
	let slots = [];
	let start = { x: 0, y: 0 };
	let pointer = { x: 0, y: 0 };
	let grab = { x: 0, y: 0 };
	let frame = 0;
	let lastFrame = 0;
	let draggedAt = 0;

	$effect(() => () => {
		clearTimeout(press?.timer);
		cancelAnimationFrame(frame);
	});

	/** Platz, an dem Karte i während des Ziehens steht. @param {number} i */
	function place(i) {
		if (!drag) return i;
		if (i === drag.from) return drag.to;
		if (i > drag.from && i <= drag.to) return i - 1;
		if (i < drag.from && i >= drag.to) return i + 1;
		return i;
	}

	/** @param {number} i */
	function shift(i) {
		const to = place(i);
		return to === i ? undefined : `translate(${slots[to].x - slots[i].x}px, ${slots[to].y - slots[i].y}px)`;
	}

	/** @param {PointerEvent & { currentTarget: HTMLElement }} e @param {number} index */
	function onDown(e, index) {
		if (drag || press || e.button !== 0 || /** @type {HTMLElement} */ (e.target).closest('button')) return;
		const touch = e.pointerType !== 'mouse';
		start = pointer = { x: e.clientX, y: e.clientY };
		press = { index, el: e.currentTarget, pointerId: e.pointerId, touch };
		if (touch) press.timer = setTimeout(startDrag, LONG_PRESS);
	}

	function startDrag() {
		if (!press || !listEl) return;
		slots = [...listEl.children].map((el) => {
			const r = el.getBoundingClientRect();
			return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height };
		});
		const slot = slots[press.index];
		grab = { x: start.x + scrollX - slot.x, y: start.y + scrollY - slot.y };
		drag = { from: press.index, to: press.index, width: slot.w, x: 0, y: 0, landing: false };
		try {
			listEl.setPointerCapture(press.pointerId);
		} catch {
			// Pointer schon losgelassen
		}
		navigator.vibrate?.(15);
		lastFrame = performance.now();
		follow(lastFrame);
	}

	/** Läuft bei jedem Bild, damit auch beim Scrollen am Rand alles mitkommt. @param {number} now */
	function follow(now) {
		if (!drag || drag.landing) return;
		const seconds = Math.min(now - lastFrame, 50) / 1000;
		lastFrame = now;
		const up = SCROLL_EDGE - pointer.y;
		const down = pointer.y - (innerHeight - SCROLL_EDGE);
		const depth = up > 0 ? -up : Math.max(down, 0);
		const speed = Math.max(-1, Math.min(1, depth / SCROLL_EDGE)) * SCROLL_SPEED;
		if (speed) scrollBy({ top: speed * seconds, behavior: 'instant' });

		track();
		frame = requestAnimationFrame(follow);
	}

	function track() {
		if (!drag || drag.landing) return;
		drag.x = pointer.x - grab.x;
		drag.y = pointer.y - grab.y;
		drag.to = nearestSlot() ?? drag.to;
	}

	/** Platz unter dem Zeiger, oder undefined wenn er weit neben der Liste ist. */
	function nearestSlot() {
		const x = pointer.x + scrollX;
		const y = pointer.y + scrollY;
		let best;
		let min = Infinity;
		slots.forEach((s, i) => {
			const dist = Math.hypot(x - s.x - s.w / 2, y - s.y - s.h / 2);
			if (dist < min && dist < s.h) [best, min] = [i, dist];
		});
		return best;
	}

	/** @param {PointerEvent} e */
	function onMove(e) {
		if (!press || e.pointerId !== press.pointerId) return;
		pointer = { x: e.clientX, y: e.clientY };
		if (drag) return track();
		const dist = Math.hypot(pointer.x - start.x, pointer.y - start.y);
		if (press.touch) {
			if (dist > 8) endPress();
		} else if (dist >= 5) startDrag();
	}

	/** @param {PointerEvent} e */
	function onUp(e) {
		if (!press || e.pointerId !== press.pointerId) return;
		drop(true);
	}

	function endPress() {
		clearTimeout(press?.timer);
		press = null;
	}

	/** Karte auf ihren Platz gleiten lassen, danach übernehmen oder verwerfen. @param {boolean} keep */
	function drop(keep) {
		endPress();
		if (!drag || drag.landing) return;
		cancelAnimationFrame(frame);
		draggedAt = Date.now();
		if (!keep) drag.to = drag.from;
		drag.landing = true;
		drag.x = slots[drag.to].x - scrollX;
		drag.y = slots[drag.to].y - scrollY;
		setTimeout(() => {
			if (!drag) return;
			const { from, to } = drag;
			drag = null;
			if (from === to) return;
			move(from, to);
			save();
		}, GLIDE);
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
			if (drag) e.preventDefault();
		};
		node.addEventListener('touchmove', handler, { passive: false });
		return { destroy: () => node.removeEventListener('touchmove', handler) };
	}

	/** @type {import('$app/forms').SubmitFunction} */
	const submit = () => {
		saving = true;
		return async ({ update }) => {
			// SvelteKit setzt den Fokus nach dem Speichern zurück, die Pfeile sollen ihn behalten
			const focused = document.activeElement;
			await update({ reset: false });
			if (focused instanceof HTMLElement && focused.isConnected) focused.focus();
			saving = false;
		};
	};
</script>

<svelte:window
	onpointermove={onMove}
	onpointerup={onUp}
	onpointercancel={() => drop(false)}
	onkeydown={(e) => e.key === 'Escape' && drop(false)}
/>

<section class="top">
	<div class="head">
		<h2 class="section-title">Meine Top 10</h2>
		{#if order.length < 10}
			<button
				type="button"
				class="btn {picking ? 'btn-ghost' : 'btn-primary'}"
				onclick={() => (picking = !picking)}
				aria-expanded={picking}
			>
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
			class:sorting={drag}
			style:--glide="{GLIDE}ms"
			bind:this={listEl}
			use:blockScroll
			onclickcapture={onClickCapture}
		>
			{#each order as item, i (item.id)}
				<li
					class="item"
					class:lifted={drag?.from === i}
					style:transform={shift(i)}
					animate:flip={{ duration: GLIDE }}
					onpointerdown={(e) => onDown(e, i)}
					oncontextmenu={(e) => press?.touch && e.preventDefault()}
					ondragstart={(e) => e.preventDefault()}
				>
					<MovieCard movie={{ ...item, rating: 0 }} rank={place(i) + 1} />
					{#if drag?.from === i}<span class="slot">{place(i) + 1}</span>{/if}
					<div class="controls">
						<button type="button" class="ctrl" onclick={(e) => step(e, i, -1)} disabled={i === 0} aria-label="{item.title} einen Platz nach vorne">←</button>
						<button type="button" class="ctrl" onclick={(e) => step(e, i, 1)} disabled={i === order.length - 1} aria-label="{item.title} einen Platz nach hinten">→</button>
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

{#if drag}
	<div
		class="ghost"
		class:landing={drag.landing}
		style:--glide="{GLIDE}ms"
		style:width="{drag.width}px"
		style:transform="translate({drag.x}px, {drag.y}px)"
		aria-hidden="true"
		inert
	>
		<div class="lift"><MovieCard movie={{ ...order[drag.from], rating: 0 }} rank={drag.to + 1} /></div>
	</div>
{/if}

<style>
	.head {
		display: flex;
		align-items: center;
		gap: 1.25rem;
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

	.sorting {
		cursor: grabbing;
	}

	.item {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		touch-action: pan-y;
		user-select: none;
		-webkit-user-select: none;
		-webkit-touch-callout: none;
		cursor: grab;
	}

	.sorting .item {
		cursor: inherit;
		transition: transform var(--glide) ease;
	}

	.item :global(img) {
		pointer-events: none;
	}

	.lifted > :global(*:not(.slot)) {
		visibility: hidden;
	}

	/* Rahmen an der Stelle, wo die Karte landen würde */
	.slot {
		position: absolute;
		inset: 0 0 auto;
		display: grid;
		place-items: center;
		aspect-ratio: 2 / 3;
		border: 2px dashed var(--accent);
		border-radius: var(--radius-sm);
		background: var(--accent-soft);
		font-size: 2.5rem;
		font-weight: 700;
	}

	.ghost {
		position: fixed;
		top: 0;
		left: 0;
		z-index: 100;
		pointer-events: none;
	}

	.ghost.landing {
		transition: transform var(--glide) ease;
	}

	.lift {
		transform: rotate(2deg) scale(1.06);
		transition: transform var(--glide) ease;
		filter: drop-shadow(0 24px 30px rgba(0, 0, 0, 0.6));

		@starting-style {
			transform: none;
		}
	}

	.landing .lift {
		transform: none;
	}

	.controls {
		display: flex;
		margin-top: auto;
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
