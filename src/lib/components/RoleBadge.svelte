<script>
	/** @type {Record<string, string>} */
	const LABELS = { user: 'User', friend: 'Friend', admin: 'Admin' };

	/** @type {{ role: string }} */
	let { role } = $props();
</script>

<span class="badge role-{role}">{LABELS[role] ?? role}</span>

<style>
	.badge {
		font-size: 0.72rem;
		font-weight: 600;
		padding: 0.2rem 0.6rem;
		border-radius: 999px;
		background: var(--glass-strong);
		color: var(--text-dim);
		white-space: nowrap;
	}

	.role-friend {
		background: rgba(48, 209, 88, 0.15);
		color: #8ee6a6;
	}

	.role-admin {
		background: var(--accent-soft);
		color: #6cb6ff;
	}
</style>
