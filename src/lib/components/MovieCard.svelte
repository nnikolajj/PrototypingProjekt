<script>
	import { page } from '$app/state';
	import { invalidate } from '$app/navigation';
	import { img } from '#lib/tmdb-image.js';

	/** @type {{ movie: {id:number,title:string,poster:string|null,year:string,rating:number}, rank?: number }} */
	let { movie, rank } = $props();

	/** @type {boolean | null} */
	let optimistic = $state(null);
	let busy = $state(false);
	const listed = $derived(optimistic ?? (page.data.watchlist ?? []).includes(movie.id));

	async function toggle() {
		const on = !listed;
		optimistic = on;
		busy = true;
		try {
			const res = await fetch('/api/merkliste', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ id: movie.id, title: movie.title, poster: movie.poster, year: movie.year, on })
			});
			if (res.ok) await invalidate('app:merkliste');
		} finally {
			optimistic = null;
			busy = false;
		}
	}
</script>

<div class="wrap">
	<a href="/film/{movie.id}" class="card">
		<div class="poster">
			{#if movie.poster}
				<img src={img(movie.poster, 'w342')} alt="Poster: {movie.title}" loading="lazy" />
			{:else}
				<div class="placeholder">🎬</div>
			{/if}
			{#if rank}<span class="rank">{rank}</span>{/if}
			{#if movie.rating}
				<span class="rating">★ {movie.rating.toFixed(1)}</span>
			{/if}
		</div>
		<div class="meta">
			<span class="title">{movie.title}</span>
			{#if movie.year}<span class="year">{movie.year}</span>{/if}
		</div>
	</a>
	{#if page.data.user}
		<button
			class="fav"
			class:on={listed}
			aria-pressed={listed}
			aria-label="{movie.title} {listed ? 'von der Merkliste nehmen' : 'auf die Merkliste'}"
			title={listed ? 'Von der Merkliste nehmen' : 'Auf die Merkliste'}
			disabled={busy}
			onclick={toggle}>{listed ? '★' : '☆'}</button
		>
	{/if}
</div>

<style>
	.wrap {
		position: relative;
	}

	.fav {
		position: absolute;
		top: 8px;
		right: 8px;
		z-index: 1;
		display: grid;
		place-items: center;
		width: 34px;
		height: 34px;
		border-radius: 50%;
		border: 1px solid rgba(255, 255, 255, 0.15);
		background: rgba(0, 0, 0, 0.55);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		color: #fff;
		font-size: 1.05rem;
		line-height: 1;
		cursor: pointer;
		transition:
			transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1),
			background 0.2s;
	}

	.fav:hover {
		background: rgba(0, 0, 0, 0.75);
	}

	.fav.on {
		color: #fbbf24;
	}

	.fav:disabled {
		cursor: progress;
	}

	.wrap:hover .fav {
		transform: translate(-1px, -4px);
	}

	@media (hover: hover) {
		.fav:not(.on) {
			opacity: 0;
			transition:
				opacity 0.2s,
				transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1),
				background 0.2s;
		}

		.wrap:hover .fav,
		.wrap:focus-within .fav {
			opacity: 1;
		}
	}

	.card {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	.poster {
		position: relative;
		aspect-ratio: 2 / 3;
		border-radius: var(--radius-sm);
		overflow: hidden;
		background: var(--bg-elev);
		border: 1px solid var(--glass-border);
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
		transition:
			transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1),
			box-shadow 0.3s;
	}

	.card:hover .poster {
		transform: translateY(-4px) scale(1.02);
		box-shadow:
			0 18px 40px rgba(0, 0, 0, 0.5),
			0 0 0 1px rgba(10, 132, 255, 0.5);
	}

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.placeholder {
		height: 100%;
		display: grid;
		place-items: center;
		font-size: 2.5rem;
		opacity: 0.4;
	}

	.rating,
	.rank {
		position: absolute;
		font-size: 0.75rem;
		font-weight: 600;
		padding: 0.25rem 0.55rem;
		border-radius: 999px;
		background: rgba(0, 0, 0, 0.55);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		border: 1px solid rgba(255, 255, 255, 0.15);
	}

	.rating {
		right: 8px;
		bottom: 8px;
	}

	.rank {
		left: 8px;
		top: 8px;
		background: var(--accent);
		border-color: transparent;
	}

	.meta {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.title {
		font-weight: 600;
		font-size: 0.95rem;
		line-height: 1.25;
	}

	.year {
		font-size: 0.8rem;
		color: var(--text-dim);
	}
</style>
