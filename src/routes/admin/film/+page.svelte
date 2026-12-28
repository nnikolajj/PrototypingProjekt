<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import FilmForm from '#lib/components/FilmForm.svelte';

	let { data, form } = $props();
</script>

<svelte:head><title>Film hinzufügen · Bragirium</title></svelte:head>

<PageHeader
	title="Film hinzufügen"
	subtitle="Neuer Eintrag in der Tabelle «Filme». Nur der Titel ist Pflicht."
	crumbs={[{ label: 'Startseite', href: '/' }, { label: 'Profil', href: '/profil' }, { label: 'Film hinzufügen' }]}
/>

<FilmForm {form} initial={data.prefill} submitLabel="Film hinzufügen" confirmLabel="Trotzdem hinzufügen" />
