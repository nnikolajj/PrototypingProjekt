<script>
	import Avatar from '#lib/components/Avatar.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';

	let { data } = $props();
</script>

<svelte:head><title>User · Bragirium</title></svelte:head>

<PageHeader
	title="Top 10 von anderen"
	subtitle="Schau dir an, welche Filme andere am besten finden."
	crumbs={[{ label: 'Startseite', href: '/' }, { label: 'Profil', href: '/profil' }, { label: 'User' }]}
/>

<form action="/u" method="GET" class="search" role="search">
	<input
		class="input"
		type="search"
		name="q"
		value={data.q}
		maxlength="60"
		placeholder="Name oder Username"
		aria-label="User suchen"
		autocomplete="off"
	/>
	<button class="btn btn-primary">Suchen</button>
</form>

<h2 class="section-title">{data.q ? `Ergebnisse für «${data.q}»` : 'User mit einer Top 10'}</h2>
{#if data.users.length}
	<ul class="users">
		{#each data.users as u (u.username)}
			<li>
				<a class="user glass" href="/u/{u.username}">
					<Avatar url={u.avatar_url} name={u.name} size={52} />
					<span class="names">
						<strong>{u.name}</strong>
						<small class="muted">@{u.username}</small>
					</span>
					<small class="muted">
						{u.top_count ? `${u.top_count} ${u.top_count === 1 ? 'Film' : 'Filme'}` : 'Noch keine Top 10'}
					</small>
				</a>
			</li>
		{/each}
	</ul>
{:else}
	<p class="muted">{data.q ? 'Keine User gefunden.' : 'Noch niemand hat eine Top 10.'}</p>
{/if}

<style>
	.search {
		display: flex;
		gap: 0.75rem;
		max-width: 520px;
		margin-bottom: 2.5rem;
	}

	.search .input {
		flex: 1;
		min-width: 0;
	}

	.users {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
		gap: 1rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.user {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		padding: 0.9rem 1.1rem;
		transition: background 0.2s;
	}

	.user:hover {
		background: var(--glass-strong);
	}

	.names {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		overflow-wrap: anywhere;
	}
</style>
