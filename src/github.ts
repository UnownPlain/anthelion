import { extname } from 'node:path';

import { delay } from 'es-toolkit/promise/delay';
import ky from 'ky';

import { config, getGithubClient } from '@/config';
import { compareVersions } from '@/helpers';

const INSTALLER_EXTENSIONS = new Set(['.exe', '.msi', '.msix', '.msixbundle', '.appx', '.zip']);
const COMMIT_FEED_REGEX = /Grit::Commit\/([0-9a-f]{40})/;

type GitHubRepository = {
	owner: string;
	repo: string;
};

type LatestReleaseOptions = GitHubRepository & {
	kind?: 'stable' | 'prerelease' | 'all';
	tagRegex?: RegExp;
	useLatestEndpoint?: boolean;
	sortByVersion?: boolean;
	perPage?: number;
	assetRegex?: RegExp;
};

type LatestFileCommitOptions = GitHubRepository & {
	branch?: string;
	path: string;
};

function versionFromTag(tag: string, tagRegex?: RegExp) {
	const version = tag.replace(/^v/, '');
	return tagRegex ? version.replace(tagRegex, '') : version;
}

export async function getLatestFileCommit({
	owner,
	repo,
	branch = 'HEAD',
	path,
}: LatestFileCommitOptions) {
	const feedUrl = `https://github.com/${owner}/${repo}/commits/${branch}/${path}.atom`;
	const response = await ky(feedUrl, {
		headers: {
			range: 'bytes=0-4095',
		},
	});
	let feed = await response.text();
	let commit = COMMIT_FEED_REGEX.exec(feed)?.[1];

	if (!commit && response.status === 206) {
		feed = await ky(feedUrl).text();
		commit = COMMIT_FEED_REGEX.exec(feed)?.[1];
	}

	if (!commit) {
		throw new Error('Failed to extract latest file commit from GitHub feed');
	}

	return commit;
}

export async function getLatestReleaseFromRedirect({
	owner,
	repo,
	tagRegex,
}: GitHubRepository & { tagRegex?: RegExp }) {
	const response = await ky.head(`https://github.com/${owner}/${repo}/releases/latest`, {
		redirect: 'manual',
		throwHttpErrors: false,
	});
	const location = response.headers.get('location');

	if (!location) {
		throw new Error('No GitHub release redirect found');
	}

	const releaseUrl = new URL(location, 'https://github.com');
	const pathParts = releaseUrl.pathname.split('/').filter(Boolean);
	const releasesIndex = pathParts.indexOf('releases');
	const tag = pathParts.slice(releasesIndex + 2).join('/');

	if (pathParts.at(-1) === 'latest') {
		throw new Error(`GitHub repository has moved: ${releaseUrl.href}`);
	}
	if (releasesIndex === -1 || pathParts[releasesIndex + 1] !== 'tag' || !tag) {
		throw new Error(`Unexpected GitHub release redirect: ${releaseUrl.href}`);
	}

	return {
		version: versionFromTag(tag, tagRegex),
		tag: tag.replace(/^v/, ''),
		rawTag: tag,
		title: undefined,
		assetNames: () => [],
		urls: () => [],
	};
}

export async function getLatestRelease(options: LatestReleaseOptions) {
	const {
		owner,
		repo,
		kind = 'stable',
		tagRegex,
		useLatestEndpoint,
		sortByVersion,
		perPage = 25,
		assetRegex,
	} = options;
	const isInstallerAsset = (name: string) =>
		INSTALLER_EXTENSIONS.has(extname(name)) && (!assetRegex || name.search(assetRegex) !== -1);
	const githubClient = await getGithubClient();
	let release;

	if (useLatestEndpoint) {
		const { data } = await githubClient.rest.repos.getLatestRelease({ owner, repo });
		release = data;
	} else {
		let { data: releases } = await githubClient.rest.repos.listReleases({
			owner,
			repo,
			per_page: perPage,
		});

		switch (kind) {
			case 'all':
				break;
			case 'prerelease':
				releases = releases.filter((release) => release.prerelease);
				break;
			case 'stable':
				releases = releases.filter((release) => !release.prerelease);
				break;
		}

		if (tagRegex) {
			releases = releases.filter((release) => release.tag_name.search(tagRegex) !== -1);
		}

		if (sortByVersion) {
			releases = releases.filter(
				(release) =>
					!release.draft &&
					/^\d+(?:\.\d+)*$/.test(versionFromTag(release.tag_name, tagRegex)) &&
					(!assetRegex || release.assets.some((asset) => isInstallerAsset(asset.name))),
			);
			releases.sort((a, b) =>
				compareVersions(versionFromTag(b.tag_name, tagRegex), versionFromTag(a.tag_name, tagRegex)),
			);
		}

		release = releases[0];
	}

	if (!release) {
		throw new Error('No GitHub release found');
	}

	return {
		version: versionFromTag(release.tag_name, tagRegex),
		tag: release.tag_name.replace(/^v/, ''),
		rawTag: release.tag_name,
		title: release.name,
		assets: release.assets,
		assetNames: () => release.assets.map((asset) => asset.name),
		urls: () =>
			release.assets
				.filter((asset) => isInstallerAsset(asset.name))
				.map((asset) => asset.browser_download_url),
	};
}

export async function getReleaseByTag(options: GitHubRepository & { tag: string }) {
	const { owner, repo, tag } = options;
	const githubClient = await getGithubClient();
	const { data } = await githubClient.rest.repos.getReleaseByTag({
		owner,
		repo,
		tag,
	});

	return data;
}

export async function getRepositoryHeadSha() {
	const repository = config.github?.repository;

	if (!repository) {
		throw new Error('Set github.repository in anthelion.config.ts');
	}

	const { owner, repo, branch } = repository;

	const githubClient = await getGithubClient();
	const { data } = await githubClient.rest.repos.getCommit({
		owner,
		repo,
		ref: branch,
		// Octokit only forwards cache options through a custom fetch.
		request: {
			fetch: (url: string, init: RequestInit) => fetch(url, { ...init, cache: 'no-store' }),
		},
	});

	return data.sha;
}

export async function closeAllButMostRecentPR(packageIdentifier: string) {
	if (config.dryRun) {
		return;
	}

	// Wait for GitHub API to update
	await delay(10_000);

	const { owner, repo } = config.github.targetRepository;
	const githubClient = await getGithubClient();
	const { viewer } = await githubClient.graphql<{ viewer: { login: string } }>(`
		query {
			viewer {
				login
			}
		}
	`);

	const prSearch = await githubClient.rest.search.issuesAndPullRequests({
		q: `${packageIdentifier} in:title is:pr author:${viewer.login} is:open repo:${owner}/${repo} sort:created-desc`,
	});

	for (const pr of prSearch.data.items.slice(1)) {
		await githubClient.rest.pulls.update({
			owner,
			repo,
			pull_number: pr.number,
			state: 'closed',
		});
	}
}
