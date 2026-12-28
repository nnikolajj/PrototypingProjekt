<script>
	import { page } from '$app/state';

	let title = $state('');
	let body = $state('');
	let sending = $state(false);
	let sent = $state(false);
	let message = $state('');

	/** @param {SubmitEvent} e */
	async function submit(e) {
		e.preventDefault();
		sending = true;
		message = '';
		try {
			const res = await fetch('/api/feedback', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ title, body, page: page.url.pathname })
			});
			if (res.ok) {
				title = body = '';
				sent = true;
			} else {
				message = (await res.json().catch(() => null))?.message ?? 'Senden fehlgeschlagen.';
			}
		} catch {
			message = 'Keine Verbindung. Dein Text ist noch da, versuch es nochmals.';
		} finally {
			sending = false;
		}
	}
</script>

<form class="form" onsubmit={submit} oninput={() => (sent = false)}>
	<label class="field">
		<span>Titel</span>
		<input class="input" bind:value={title} maxlength="100" placeholder="Was ist das Problem?" autocomplete="off" required />
	</label>
	<label class="field">
		<span>Beschreibung</span>
		<textarea class="input" bind:value={body} maxlength="2000" rows="4" placeholder="Was hast du gemacht, und was ist passiert?" required
		></textarea>
	</label>
	<small class="hint">Mitgeschickt werden dein Name und die Seite {page.url.pathname}</small>

	{#if message}<p class="alert alert-error" role="alert">{message}</p>{/if}
	{#if sent}<p class="alert alert-success" role="status">Danke, deine Meldung ist angekommen.</p>{/if}

	<button class="btn btn-primary" disabled={sending || !title.trim() || !body.trim()}>
		{sending ? 'Sendet …' : 'Senden'}
	</button>
</form>

<style>
	.form {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	textarea {
		resize: vertical;
		min-height: 6rem;
	}

	.hint {
		overflow-wrap: anywhere;
	}

	.alert {
		margin: 0;
	}
</style>
