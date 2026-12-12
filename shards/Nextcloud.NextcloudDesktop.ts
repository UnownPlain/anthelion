export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nextcloud-releases',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/nextcloud-releases/desktop/releases/download/v{version}/Nextcloud-{version}-x64.msi',
	],
});
