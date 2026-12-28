<script>
	import { enhance } from '$app/forms';
	import PageHeader from '#lib/components/PageHeader.svelte';

	let { data, form } = $props();

	/** @type {number | null} */
	let confirming = $state(null);

	/** @param {string} d */
	const when = (d) =>
		new Date(d).toLocaleString('de-CH', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Zurich' });
</script>

<svelte:head><title>Meldungen · Bragirium</title></svelte:head>

<PageHeader
	title="Meldungen"
	subtitle="Probleme, die User gemeldet haben."
	crumbs={[{ label: 'Startseite', href: '/' }, { label: 'Profil', href: '/profil' }, { label: 'Meldungen' }]}
/>

{#if form?.message}<p class="alert alert-error note" role="alert">{form.message}</p>{/if}

{#if data.items.length}
	<ul class="items">
		{#each data.items as item (item.id)}
			<li>
				<details class="item glass">
					<summary>{item.title}</summary>
					<p class="meta muted">
						Von <strong>{item.author.name}</strong> (@{item.author.username}) am {when(item.created_at)}
						{#if item.page}· Seite <a href={item.page}>{item.page}</a>{/if}
					</p>
					<p class="body">{item.body}</p>
					{#if confirming === item.id}
						<form method="POST" action="?/delete" use:enhance class="actions">
							<input type="hidden" name="id" value={item.id} />
							<span>Wirklich löschen?</span>
							<button class="btn btn-primary btn-sm">Ja, löschen</button>
							<button type="button" class="btn btn-ghost btn-sm" onclick={() => (confirming = null)}>Abbrechen</button>
						</form>
					{:else}
						<button class="btn btn-ghost btn-sm" onclick={() => (confirming = item.id)}>Löschen</button>
					{/if}
				</details>
			</li>
		{/each}
	</ul>
{:else}
	<p class="muted">Keine Meldungen vorhanden.</p>
{/if}

<style>
	.note,
	.items {
		max-width: 720px;
	}

	.items {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.item {
		padding: 1rem 1.25rem;
		overflow-wrap: anywhere;
	}

	summary {
		font-weight: 600;
		cursor: pointer;
	}

	.meta {
		margin: 0.9rem 0 0;
		font-size: 0.85rem;
	}

	.meta a {
		text-decoration: underline;
	}

	.body {
		margin: 0.75rem 0 1.1rem;
		line-height: 1.55;
		white-space: pre-wrap;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
	}
</style>
