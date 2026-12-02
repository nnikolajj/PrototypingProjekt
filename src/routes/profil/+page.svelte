<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Avatar from '#lib/components/Avatar.svelte';
	import AvatarPicker from '#lib/components/AvatarPicker.svelte';
	import RoleBadge from '#lib/components/RoleBadge.svelte';

	let { data, form } = $props();
	const user = $derived(data.user);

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
