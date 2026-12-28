<script>
	import { enhance } from '$app/forms';
	import PageHeader from '#lib/components/PageHeader.svelte';

	let { form } = $props();

	let saving = $state(false);

	const values = $derived(form && 'values' in form ? form.values : null);
	/** @type {Record<string, string>} */
	const errors = $derived((form && 'errors' in form && form.errors) || {});
	const duplicate = $derived(!!form && 'duplicate' in form);

	/** @type {import('$app/forms').SubmitFunction} */
	const submit = () => {
		saving = true;
		return async ({ result, update }) => {
			// Nur nach dem Speichern leeren, bei Fehlern bleiben die Eingaben stehen
			await update({ reset: result.type === 'success' });
			saving = false;
		};
	};
</script>

<svelte:head><title>Film hinzufügen · Bragirium</title></svelte:head>

<PageHeader
	title="Film hinzufügen"
	subtitle="Neuer Eintrag in der Tabelle «Filme». Nur der Titel ist Pflicht."
	crumbs={[{ label: 'Startseite', href: '/' }, { label: 'Profil', href: '/profil' }, { label: 'Film hinzufügen' }]}
/>

{#snippet field(
	/** @type {'titel' | 'tmdb_id' | 'link' | 'detail' | 'gratis_link'} */ name,
	/** @type {string} */ label,
	/** @type {string} */ hint,
	/** @type {import('svelte/elements').HTMLInputAttributes} */ attrs
)}
	<label class="field">
		<span>{label}</span>
		<input
			class="input"
			{name}
			value={values?.[name] ?? ''}
			autocomplete="off"
			aria-invalid={!!errors[name]}
			aria-describedby="{name}-info"
			{...attrs}
		/>
		<small id="{name}-info" class={errors[name] ? 'error-text' : 'hint'}>{errors[name] ?? hint}</small>
	</label>
{/snippet}

<form method="POST" use:enhance={submit} class="form glass" novalidate>
	{@render field('titel', 'Titel *', 'Deutscher Titel wie auf TMDB, damit «Anschauen» den Film findet', {
		maxlength: 300,
		required: true
	})}
	{@render field('tmdb_id', 'TMDB-ID', 'Zahl aus der TMDB-Adresse, z.B. 847 bei themoviedb.org/movie/847', {
		inputmode: 'numeric'
	})}
	{@render field('link', 'Link', 'Seite zum Film', { type: 'url', placeholder: 'https://…' })}
	{@render field('detail', 'Player-Link (detail)', 'Adresse, die «Anschauen» abspielt', {
		type: 'url',
		placeholder: 'https://…'
	})}
	<label class="check">
		<input type="checkbox" name="gratis" checked={values?.gratis ?? false} />
		<span>Gratis verfügbar</span>
	</label>
	{@render field('gratis_link', 'Gratis-Link', 'Seite mit den Gratis-Anbietern', { type: 'url', placeholder: 'https://…' })}

	{#if form && 'success' in form}<p class="alert alert-success" role="status">✓ {form.success}</p>{/if}
	{#if form && 'message' in form}<p class="alert alert-error" role="alert">{form.message}</p>{/if}
	{#if duplicate}
		<p class="alert alert-error" role="alert">
			«{values?.titel}» gibt es schon. «Anschauen» nimmt bei gleichem Titel immer den älteren Eintrag.
		</p>
		<button class="btn btn-primary" name="trotzdem" value={values?.titel} disabled={saving}>
			{saving ? 'Speichert …' : 'Trotzdem hinzufügen'}
		</button>
	{:else}
		<button class="btn btn-primary" disabled={saving}>{saving ? 'Speichert …' : 'Film hinzufügen'}</button>
	{/if}
</form>

<style>
	.form {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		max-width: 720px;
		padding: 1.5rem 1.75rem;
	}

	.check {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		font-size: 0.95rem;
		cursor: pointer;
	}

	.check input {
		width: 1.1rem;
		height: 1.1rem;
		accent-color: var(--accent);
	}

	.alert {
		margin: 0;
	}

	.btn {
		align-self: flex-start;
	}

	/* ===== Mobile ===== */
	@media (max-width: 720px) {
		.form {
			padding: 1.25rem;
		}

		.btn {
			align-self: stretch;
		}
	}
</style>
