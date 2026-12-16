<script>
	import MovieCard from './MovieCard.svelte';

	/** @type {{ movies: any[], ranked?: boolean, empty?: string, below?: import('svelte').Snippet<[any]> }} */
	let { movies, ranked = false, empty = 'Keine Filme gefunden.', below } = $props();
</script>

{#if movies.length}
	<div class="movie-grid">
		{#each movies as movie, i (movie.id)}
			{#if below}
				<div>
					<MovieCard {movie} rank={ranked ? i + 1 : undefined} />
					{@render below(movie)}
				</div>
			{:else}
				<MovieCard {movie} rank={ranked ? i + 1 : undefined} />
			{/if}
		{/each}
	</div>
{:else}
	<p class="muted">{empty}</p>
{/if}
