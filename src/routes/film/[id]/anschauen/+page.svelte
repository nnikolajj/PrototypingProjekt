<script>
	import Breadcrumb from '#lib/components/Breadcrumb.svelte';
	import VoePlayer from '#lib/components/VoePlayer.svelte';


	let { data } = $props();
	const m = $derived(data.movie);
	const genre = $derived(m.genres[0]);

	let lightsOff = $state(false);
</script>

<svelte:head><title>{m.title} anschauen · Bragirium</title></svelte:head>

<div class="dimmer" class:on={lightsOff}></div>

<Breadcrumb
	items={[
		{ label: 'Startseite', href: '/' },
		...(genre ? [{ label: genre.name, href: `/genres/${genre.id}` }] : []),
		{ label: m.title, href: `/film/${m.id}` },
		{ label: 'Anschauen' }
	]}
/>

<div class="head">
	<h1>{m.title}</h1>
	<button
		class="btn btn-ghost lamp"
		class:active={lightsOff}
		onclick={() => (lightsOff = !lightsOff)}
		title={lightsOff ? 'Licht an' : 'Licht aus'}
		aria-pressed={lightsOff}
	>
		💡 {lightsOff ? 'Licht an' : 'Licht aus'}
	</button>
</div>
<div class="player glass" class:spot={lightsOff}>
	<VoePlayer src={data.stream} />
</div>

<style>
	.dimmer {
		position: fixed;
		inset: 0;
		background: black;
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.5s;
		z-index: 60;
	}

	.dimmer.on {
		opacity: 0.96;
	}

	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	h1 {
		font-size: clamp(2rem, 4vw, 2.8rem);
	}

	.lamp {
		position: relative;
		z-index: 65;
	}

	.lamp.active {
		opacity: 0.7;
	}

	.player {
		position: relative;
		aspect-ratio: auto;
		overflow: hidden;
		padding: 0;
	}

	.player.spot {
		z-index: 65;
		box-shadow: 0 0 80px rgba(10, 132, 255, 0.12);
	}

	.player img {
		width: 100%;
		height: 100%;
		border: 0;
		object-fit: cover;
	}
</style>
