import cloudflare from '@cloudflare/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
	extends: [cloudflare],
	env: cloudflare.env,
	ignorePatterns: [...cloudflare.ignorePatterns, 'dist/**'],
	overrides: [
		{ files: ['src/main.ts', 'src/helpers.ts'], rules: { 'no-console': 'off' } },
		{
			files: ['shards/*.ts'],
			rules: {
				'no-restricted-imports': [
					'error',
					{
						patterns: [
							{
								group: ['./*', '../shards/*', '@/shards/*'],
								message: 'Keep related packages together in a .Group.ts shard.',
							},
						],
					},
				],
			},
		},
	],
});
