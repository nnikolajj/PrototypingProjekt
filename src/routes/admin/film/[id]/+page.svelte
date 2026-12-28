<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import FilmForm from '#lib/components/FilmForm.svelte';

	let { data, form } = $props();
</script>

<svelte:head><title>Film bearbeiten · Bragirium</title></svelte:head>

<PageHeader
	title="Film bearbeiten"
	subtitle="Nur der Titel ist Pflicht."
	crumbs={[
		{ label: 'Startseite', href: '/' },
		data.tmdbId ? { label: data.film.titel, href: `/film/${data.tmdbId}` } : { label: 'Profil', href: '/profil' },
		{ label: 'Film bearbeiten' }
	]}
/>

<FilmForm {form} initial={data.film} submitLabel="Änderungen speichern" confirmLabel="Trotzdem speichern" />
