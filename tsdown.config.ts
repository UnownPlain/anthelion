import { defineConfig } from 'tsdown';
import zodCompiler from 'zod-compiler/rolldown';

export default defineConfig([
	{
		entry: {
			'schema/shard': 'src/schema/shard.ts',
			config: 'src/config.ts',
			globals: 'src/globals.ts',
			github: 'src/github.ts',
			helpers: 'src/helpers.ts',
			packages: 'src/packages.ts',
			strategies: 'src/strategies.ts',
			'schema/release-notes': 'src/schema/release-notes.ts',
		},
		format: 'esm',
		plugins: [zodCompiler({ codegenMode: 'inline' })],
		dts: { generator: 'tsrs' },
		fixedExtension: false,
		hash: false,
		deps: {
			neverBundle: [/^(?!@\/)[^./]/],
		},
		minify: true,
	},
	{
		entry: {
			main: 'src/main.ts',
			test: 'src/test.ts',
		},
		plugins: [zodCompiler({ codegenMode: 'inline' })],
		dts: false,
		clean: false,
		outDir: 'dist/bin',
		fixedExtension: false,
		hash: false,
		deps: {
			neverBundle: [/^(?!@\/)[^./]/],
		},
		minify: true,
		outputOptions: {
			banner: (chunk) =>
				chunk.fileName === 'main.js' || chunk.fileName === 'test.js' ? '#!/usr/bin/env bun' : '',
			chunkFileNames: 'chunks/[name].js',
		},
	},
]);
