<script lang="ts">
	import '../app.css';
	import '../mobile.css';
	import favicon from '#lib/assets/favicon.svg';
	import Logo from '#lib/components/Logo.svelte';
	import Avatar from '#lib/components/Avatar.svelte';
	import FeedbackButton from '#lib/components/FeedbackButton.svelte';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	// Beim Anschauen stört der Knopf, im Profil steht das Formular schon auf der Seite.
	const hideFeedback = $derived(['/film/[id]/anschauen', '/profil'].includes(page.route.id ?? ''));
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Bragirium</title>
</svelte:head>

<header class="topbar">
	<div class="container bar">
		<a href="/" class="brand" aria-label="Bragirium Startseite">
			<Logo />
			<span>Bragirium</span>
		</a>

		<a
			href={data.user ? '/profil' : '/login'}
			class="profile glass"
			title={data.user ? `Profil von ${data.user.name}` : 'Anmelden'}
		>
			{#if data.user}
				<Avatar url={data.user.avatar_url} name={data.user.name} size={30} />
				<span class="profile-label">{data.user.name}</span>
			{:else}
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
					<circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.8" />
					<path
						d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"
						stroke="currentColor"
						stroke-width="1.8"
						stroke-linecap="round"
					/>
				</svg>
				<span class="profile-label">Anmelden</span>
			{/if}
		</a>
	</div>
</header>

<main class="container">
	{@render children()}
</main>

<footer class="container footer">
	<span>Filmdaten von</span>
	<a href="https://www.themoviedb.org" target="_blank" rel="noreferrer">TMDB</a>
	<span class="muted">· Nutzt die TMDB-API, ist aber nicht von TMDB unterstützt oder zertifiziert.</span>
</footer>

{#if data.user && !hideFeedback}<FeedbackButton />{/if}

<style>
	.topbar {
		position: sticky;
		top: 0;
		z-index: 50;
		backdrop-filter: blur(20px) saturate(180%);
		-webkit-backdrop-filter: blur(20px) saturate(180%);
		background: rgba(13, 16, 23, 0.6);
		border-bottom: 1px solid rgba(255, 255, 255, 0.06);
	}

	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 64px;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		font-size: 1.35rem;
		font-weight: 700;
		letter-spacing: -0.03em;
	}

	.profile {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.35rem 0.9rem 0.35rem 0.4rem;
		border-radius: 999px;
		font-size: 0.9rem;
		font-weight: 500;
		transition: background 0.2s;
		box-shadow: none;
	}

	.profile:hover {
		background: var(--glass-strong);
	}

	.profile svg {
		margin-left: 0.4rem;
	}

	main {
		padding-block: 2rem 4rem;
	}

	.footer {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		font-size: 0.8rem;
		padding-bottom: 2rem;
		color: var(--text-dim);
	}

	.footer a {
		color: #6cb6ff;
	}

	/* ===== Mobile ===== */
	@media (max-width: 560px) {
		.profile-label {
			display: none;
		}
		.profile {
			padding: 0.35rem;
		}
	}
</style>
