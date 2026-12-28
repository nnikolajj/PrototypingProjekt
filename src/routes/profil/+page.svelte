<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Avatar from '#lib/components/Avatar.svelte';
	import AvatarPicker from '#lib/components/AvatarPicker.svelte';
	import RoleBadge from '#lib/components/RoleBadge.svelte';
	import FeedbackForm from '#lib/components/FeedbackForm.svelte';
	import MovieGrid from '#lib/components/MovieGrid.svelte';
	import StarRating from '#lib/components/StarRating.svelte';
	import TopTen from '#lib/components/TopTen.svelte';

	let { data, form } = $props();
	const user = $derived(data.user);
	const lists = $derived(data.lists);
	/** @param {any} m */
	const card = (m) => ({ ...m, rating: 0, mine: m.rating });

	/** @type {Record<string, string>} */
	const errors = $derived(form && 'errors' in form && form.errors ? form.errors : {});
	let editing = $state(false);

	$effect.pre(() => {
		if (form && 'errors' in form) editing = true;
		if (form && 'saved' in form) editing = false;
	});
</script>

<svelte:head><title>Profil · Bragirium</title></svelte:head>

<PageHeader title="Profil" crumbs={[{ label: 'Startseite', href: '/' }, { label: 'Profil' }]} />

{#if user}
	{#if form && 'saved' in form}<p class="alert alert-success note" role="status">Profil gespeichert.</p>{/if}
	{#if form?.message}<p class="alert alert-error note" role="alert">{form.message}</p>{/if}

	<section class="card glass">
		{#if !editing}
			<div class="view">
				<Avatar url={user.avatar_url} name={user.name} size={96} />
				<div class="info">
					<h2>{user.name}</h2>
					<p class="muted">
						@{user.username}
						<span class="role"><RoleBadge role={user.role} /></span>
					</p>
					<p class="since muted">
						Dabei seit {new Date(user.created_at).toLocaleDateString('de-CH', {
							month: 'long',
							year: 'numeric'
						})}
					</p>
				</div>
				<div class="actions">
					{#if user.role === 'admin'}
						<a class="btn btn-ghost" href="/admin">Rollen verwalten</a>
						<a class="btn btn-ghost" href="/admin/meldungen">Meldungen ({data.reportCount})</a>
						<a class="btn btn-ghost" href="/admin/film">Film hinzufügen</a>
					{/if}
					<button class="btn btn-ghost" onclick={() => (editing = true)}>Bearbeiten</button>
					<form method="POST" action="?/logout">
						<button class="btn btn-ghost">Abmelden</button>
					</form>
				</div>
			</div>
		{:else}
			<form method="POST" action="?/update" enctype="multipart/form-data" class="edit" novalidate>
				<AvatarPicker current={user.avatar_url} name={user.name} error={errors.avatar} />
				<label class="field">
					<span>Name</span>
					<input class="input" name="name" value={form?.name ?? user.name} autocomplete="name" required />
					{#if errors.name}<small class="error-text">{errors.name}</small>{/if}
				</label>
				<label class="field">
					<span>Username</span>
					<input class="input" value={user.username} disabled />
					<small class="hint">Der Username ist dein Login und kann nicht geändert werden.</small>
				</label>
				<div class="row">
					<button type="button" class="btn btn-ghost" onclick={() => (editing = false)}>Abbrechen</button>
					<button class="btn btn-primary">Speichern</button>
				</div>
			</form>
		{/if}
	</section>

	<div class="lists">
		<TopTen top={lists.top} watched={lists.watched} message={form && 'topMessage' in form ? form.topMessage : undefined} />

		<details class="list glass">
			<summary>Merkliste <span class="count">{lists.watchlist.length}</span></summary>
			<MovieGrid movies={lists.watchlist.map(card)} empty="Noch nichts gemerkt. Tippe auf den Stern einer Filmkarte." />
		</details>

		<details class="list glass">
			<summary>Gesehen <span class="count">{lists.watched.length}</span></summary>
			<MovieGrid movies={lists.watched.map(card)} empty="Noch keine Filme als gesehen markiert.">
				{#snippet below(/** @type {any} */ m)}
					<div class="stars"><StarRating value={m.mine} /></div>
				{/snippet}
			</MovieGrid>
		</details>
	</div>

	<section class="card glass report">
		<h2>Problem melden</h2>
		<FeedbackForm />
	</section>
{/if}

<style>
	.card {
		max-width: 680px;
		padding: 1.75rem;
	}

	.view {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		flex-wrap: wrap;
	}

	.info {
		flex: 1;
		min-width: 180px;
	}

	h2 {
		font-size: 1.5rem;
	}

	.info p {
		margin: 0.2rem 0 0;
	}

	.since {
		font-size: 0.85rem;
	}

	.role {
		margin-left: 0.4rem;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.edit {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.row {
		display: flex;
		justify-content: flex-end;
		gap: 0.5rem;
	}

	.note {
		max-width: 680px;
	}

	.lists {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		margin-top: 2.5rem;
	}

	.list {
		padding: 1rem 1.25rem;
	}

	.list[open] summary {
		margin-bottom: 1.25rem;
	}

	summary {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		font-size: 1.15rem;
		font-weight: 700;
		cursor: pointer;
	}

	.count {
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--text-dim);
	}

	.report {
		margin-top: 2.5rem;
	}

	.report h2 {
		margin-bottom: 1rem;
		font-size: 1.15rem;
	}

	.stars {
		margin-top: 0.35rem;
	}

	/* ===== Mobile ===== */
	@media (max-width: 720px) {
		.card {
			padding: 1.25rem;
		}
		.view {
			flex-direction: column;
			text-align: center;
			gap: 1rem;
		}
		.info {
			min-width: 0;
		}
		.actions {
			width: 100%;
			flex-direction: column;
		}
		.actions .btn,
		.actions form {
			width: 100%;
		}
		.row .btn {
			flex: 1;
		}
	}
</style>
