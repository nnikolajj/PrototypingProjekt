import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

export default defineConfig(
	globalIgnores([
		'.svelte-kit/',
		'.wrangler/',
		'build/',
		// Stream-Teil: vorerst nicht geprüft
		'src/lib/server/voe.ts',
		'src/lib/components/VoePlayer.svelte',
		'src/routes/film/*/anschauen/',
		'src/routes/api/hls/',
		'src/routes/api/play/',
		'src/routes/api/tvplay/'
	]),
	js.configs.recommended,
	ts.configs.recommended,
	svelte.configs.recommended,
	{ languageOptions: { globals: { ...globals.browser, ...globals.node } } },
	{ files: ['**/*.svelte'], languageOptions: { parserOptions: { parser: ts.parser } } },
	{
		rules: {
			// Nur nötig, wenn die App in einem Unterordner läuft
			'svelte/no-navigation-without-resolve': 'off',
			// Map, Set und URLSearchParams sind hier nur Hilfsvariablen für Berechnungen
			'svelte/prefer-svelte-reactivity': 'off'
		}
	}
);
