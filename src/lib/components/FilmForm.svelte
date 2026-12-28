<script>
	import { enhance } from '$app/forms';

	/** @typedef {{ titel: string, tmdb_id: string, link: string, detail: string, gratis: boolean, gratis_link: string }} Film */

	/**
	 * Formular für einen Eintrag der Tabelle «Filme», zum Hinzufügen und Bearbeiten.
	 * @type {{ form: any, initial?: Partial<Film>, submitLabel: string, confirmLabel: string }}
	 */
	let { form, initial = {}, submitLabel, confirmLabel } = $props();

	let saving = $state(false);

	/** Nach dem Absenden die Eingaben, vorher die Startwerte. @type {Partial<Film>} */
	const values = $derived(form ? (form.values ?? {}) : initial);
	/** @type {Record<string, string>} */
	const errors = $derived(form?.errors ?? {});

	/** @type {import('$app/forms').SubmitFunction} */
	const submit = () => {
		saving = true;
		return async ({ result, update }) => {
			// Nur nach dem Hinzufügen leeren, sonst bleiben die Eingaben stehen
			await update({ reset: result.type === 'success' && !result.data?.values });
			saving = false;
		};
	};
</script>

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
			value={values[name] ?? ''}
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
		<input type="checkbox" name="gratis" checked={values.gratis ?? false} />
		<span>Gratis verfügbar</span>
	</label>
	{@render field('gratis_link', 'Gratis-Link', 'Seite mit den Gratis-Anbietern', { type: 'url', placeholder: 'https://…' })}

	{#if form?.success}<p class="alert alert-success" role="status">✓ {form.success}</p>{/if}
	{#if form?.message}<p class="alert alert-error" role="alert">{form.message}</p>{/if}
	{#if form?.duplicate}
		<p class="alert alert-error" role="alert">
			«{values.titel}» gibt es schon. «Anschauen» nimmt bei gleichem Titel immer den älteren Eintrag.
		</p>
		<button class="btn btn-primary" name="trotzdem" value={values.titel} disabled={saving}>
			{saving ? 'Speichert …' : confirmLabel}
		</button>
	{:else}
		<button class="btn btn-primary" disabled={saving}>{saving ? 'Speichert …' : submitLabel}</button>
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
