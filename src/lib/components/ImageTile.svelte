<script>
	import { img } from '#lib/tmdb-image.js';

	/**
	 * @type {{
	 *   href: string,
	 *   label: string,
	 *   sub?: string,
	 *   icon?: string,
	 *   image?: string | null,
	 *   ratio?: string,
	 *   reveal?: boolean
	 * }}
	 */
	let { href, label, sub, icon, image, ratio = '16 / 9', reveal = false } = $props();
</script>

<a {href} class="tile" class:reveal style:aspect-ratio={ratio}>
	{#if image}
		<img src={img(image, 'w780')} alt="" loading="lazy" />
	{/if}
	<span class="content">
		{#if icon}<span class="icon" aria-hidden="true">{icon}</span>{/if}
		<strong>{label}</strong>
		{#if sub}<small>{sub}</small>{/if}
	</span>
</a>

<style>
	.tile {
		position: relative;
		display: flex;
		align-items: flex-end;
		overflow: hidden;
		border-radius: var(--radius);
		border: 1px solid var(--glass-border);
		background: linear-gradient(135deg, var(--bg-elev), rgba(10, 132, 255, 0.25));
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
		transition:
			transform 0.25s ease,
			border-color 0.25s,
			box-shadow 0.25s;
	}

	.tile::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.25) 55%, transparent);
	}

	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.4s ease;
	}

	.tile:hover {
		transform: translateY(-3px);
		border-color: rgba(10, 132, 255, 0.7);
		box-shadow:
			0 14px 40px rgba(0, 0, 0, 0.5),
			0 0 24px var(--accent-glow);
	}

	.tile:hover img {
		transform: scale(1.06);
	}

	.content {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		padding: 1rem 1.15rem;
	}

	.icon {
		font-size: 1.3rem;
		margin-bottom: 0.25rem;
	}

	strong {
		font-size: 1.2rem;
		font-weight: 700;
		text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
	}

	small {
		font-size: 0.8rem;
		color: #d4d4d8;
	}

	.reveal {
		justify-content: center;
		align-items: center;
		text-align: center;
		background: var(--bg-elev);
		transition:
			transform 0.3s ease,
			border-color 0.3s,
			box-shadow 0.3s;
	}

	.reveal .content {
		align-items: center;
	}

	.reveal strong {
		font-size: 1.5rem;
	}

	.reveal img,
	.reveal::after {
		opacity: 0;
		transition:
			opacity 0.35s ease,
			transform 0.4s ease;
	}

	.reveal:hover,
	.reveal:focus-visible {
		transform: scale(1.04);
		border-color: rgba(255, 255, 255, 0.9);
		box-shadow:
			0 14px 40px rgba(0, 0, 0, 0.5),
			0 0 0 2px rgba(255, 255, 255, 0.25);
	}

	.reveal:hover img,
	.reveal:focus-visible img,
	.reveal:hover::after,
	.reveal:focus-visible::after {
		opacity: 1;
	}

	@media (hover: none) {
		.reveal img,
		.reveal::after {
			opacity: 1;
		}
	}
</style>
