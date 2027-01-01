import type { UpdatePackageRequest } from '@unownplain/anthelion-komac';
import { Octokit } from 'octokit';
import { afterAll, beforeEach, expect, expectTypeOf, test, vi } from 'vitest';
import { z } from 'zod';

import { urlsSchema } from '@/schema/shard';

const config = {
	shardsDirectory: 'shards',
	concurrency: 4,
	dryRun: true,
	github: {
		repository: { owner: 'example', repo: 'shards', branch: 'main' },
		targetRepository: { owner: 'microsoft', repo: 'winget-pkgs', branch: 'master' },
	},
};
const updates: Array<UpdatePackageRequest> = [];
vi.mock('@/config', () => ({
	config,
	github: new Octokit({ throttle: { enabled: false } }),
	komac: {
		updatePackage: async (request: UpdatePackageRequest) => {
			updates.push(request);
			return { manifests: [] };
		},
	},
}));

// Install the offline transport before the runner wraps fetch.
const network = vi.fn<(request: Request) => Promise<Response>>();
vi.stubGlobal('fetch', (input: string | Request | URL, init?: RequestInit) =>
	network(new Request(input, init)),
);
const { runAllShards } = await import('@/main');

vi.spyOn(console, 'log').mockImplementation(() => {});
beforeEach(() => {
	config.dryRun = true;
	updates.length = 0;
	network.mockReset();
});
afterAll(() => {
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

test('shard URLs expose Komac installer types and preserve partial ARP overrides', () => {
	expectTypeOf<z.input<typeof urlsSchema>>().toEqualTypeOf<UpdatePackageRequest['installers']>();
	const urls = [
		{
			url: 'https://example.com/app.msi',
			overrides: { AppsAndFeaturesEntries: [{ UpgradeCode: null }] },
		},
	];
	expect(urlsSchema.parse(urls)).toEqual(urls);
});

test('Android Studio shares the feed and generates each available channel once when Canary is missing', async () => {
	const stable = 'https://example.com/stable-windows.exe';
	const beta = 'https://example.com/beta-windows.exe';
	const item = [
		{ channel: 'RC', version: '2.0', download: [{ link: beta }] },
		{ channel: 'Release', version: '1.0', download: [{ link: stable }] },
	];
	network.mockImplementation(async () => Response.json({ content: { item } }));

	expect(await runAllShards(['Google.AndroidStudio.Group', 'Google.AndroidStudio.Beta'])).toBe(1);
	expect(network).toHaveBeenCalledTimes(1);
	expect(
		updates.toSorted((a, b) => a.packageIdentifier.localeCompare(b.packageIdentifier)),
	).toMatchObject([
		{
			packageIdentifier: 'Google.AndroidStudio',
			version: '1.0',
			mode: 'generate',
			installers: [{ url: stable, overrides: { Architecture: 'x64' } }],
		},
		{
			packageIdentifier: 'Google.AndroidStudio.Beta',
			version: '2.0',
			mode: 'generate',
			installers: [
				{
					url: beta,
					overrides: { Architecture: 'x64', AppsAndFeaturesEntries: [], ProductCode: null },
				},
			],
		},
	]);
});

test('CPU-Z uses the patch version in installer URLs and matches only its own release notes', async () => {
	network.mockImplementation(async ({ method, url }) => {
		if (method === 'HEAD') {
			return new Response();
		}
		if (url.endsWith('/cpuid.ver')) {
			return new Response('CPUZ=3.0.2.0');
		}
		return new Response(`
			<div class="version"><span>CPU-Z 3x02</span></div>
			<div class="release-content">Wrong build</div>
			<div class="version"><span>CPU-Z 3.02</span></div>
			<div class="release-content"><p>New processors</p></div>`);
	});

	expect(await runAllShards(['CPUID.CPU-Z'])).toBe(0);
	expect(updates).toMatchObject([
		{
			version: '3.02',
			installers: [
				'https://download.cpuid.com/cpu-z/cpu-z_3.02-en.exe',
				'https://download.cpuid.com/cpu-z/cpu-z_3.02-cn.exe',
			],
			releaseNotes: { text: 'New processors' },
		},
	]);
});

test('a failed installer check stops before fetching or cleaning release notes', async () => {
	const { resolveReleaseNotes } = await import('@/release-notes');
	const installer = 'https://example.com/missing.exe';
	network.mockImplementation(async () => new Response(null, { status: 404 }));
	const source = { source: 'plain-text', sourceUrl: 'https://example.com/notes' };
	await expect(resolveReleaseNotes(source, 'Test.App', '1', [installer])).rejects.toThrow(
		'Installer URL returned HTTP 404',
	);
	expect(network).toHaveBeenCalledExactlyOnceWith(
		expect.objectContaining({ method: 'HEAD', url: installer }),
	);
});

test('empty source text stays distinct from a standalone release link', async () => {
	const { resolveReleaseNotes } = await import('@/release-notes');
	const url = 'https://example.com/changes';
	network.mockImplementation(async () => new Response(''));
	const source = { source: 'plain-text', sourceUrl: url, cleanup: false };
	expect(
		await resolveReleaseNotes(source, 'Test.App', '1', ['https://example.com/app.exe']),
	).toEqual({ text: '', url });
	expect(
		await resolveReleaseNotes({ releaseNotesUrl: url }, 'Test.App', '1', [
			'https://example.com/app.exe',
		]),
	).toEqual({ url });
	expect(network).toHaveBeenCalledTimes(2);
});

test('an existing MinGit build stops before installer or release-note requests', async () => {
	config.dryRun = false;
	network.mockImplementation(async ({ url }) => {
		if (url.endsWith('/releases/latest')) {
			return Response.redirect(
				'https://github.com/git-for-windows/git/releases/tag/v2.50.1.windows.2',
			);
		}
		if (url.endsWith('/manifests/g/Git/MinGit/2.50.1.2/Git.MinGit.yaml')) {
			return new Response();
		}
		return new Response(null, { status: 404 });
	});

	expect(await runAllShards(['Git.MinGit'])).toBe(0);
	expect(network).toHaveBeenCalledTimes(2);
	expect(updates).toHaveLength(0);
});

test('concurrent state commits preserve each update when another writer advances the branch', async () => {
	const { updateVersionState } = await import('@/helpers');
	config.dryRun = false;
	const files = new Map<string, string>();
	let head = 'initial';
	let conflicts = 0;
	network.mockImplementation(async (request) => {
		if (request.method === 'GET') {
			return Response.json({ sha: head });
		}
		const input = Anthelion.getPath(
			await request.json(),
			'variables.input',
			z.object({
				expectedHeadOid: z.string(),
				fileChanges: z.object({
					additions: z.array(z.object({ path: z.string(), contents: z.string() })),
				}),
			}),
		);
		if (head === 'initial') {
			head = 'external';
		}
		if (input.expectedHeadOid !== head) {
			conflicts++;
			return Response.json({ errors: [{ type: 'STALE_DATA', message: 'Branch changed' }] });
		}
		for (const { path, contents } of input.fileChanges.additions) {
			files.set(path, atob(contents));
		}
		head = 'commit-' + files.size;
		return Response.json({
			data: { createCommitOnBranch: { commit: { url: 'https://example.com/commit/' + head } } },
		});
	});

	await Promise.all(
		['A', 'B', 'C'].map((id) => updateVersionState({ packageIdentifier: 'Test.' + id, state: id })),
	);
	expect(conflicts).toBe(1);
	expect(Object.fromEntries(files)).toEqual({
		'version-state/Test.A': 'A',
		'version-state/Test.B': 'B',
		'version-state/Test.C': 'C',
	});
});

test('external tools can load groups with the same definitions as the runner', async () => {
	const { loadGroup, packageJobs } = await import('@/packages');
	const members = await loadGroup('shards/Google.AndroidStudio.Group.ts');
	const jobs = await packageJobs('shards', ['Google.AndroidStudio.Beta']);
	expect(jobs).toHaveLength(1);
	expect(await jobs[0]!.load()).toBe(members['Google.AndroidStudio.Beta']);
	expect(Anthelion.isStateMatching).toBe((await import('@/helpers')).isStateMatching);
});
