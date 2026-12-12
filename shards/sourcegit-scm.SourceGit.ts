export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sourcegit-org',
		repo: 'sourcegit',
	},
	urls: [
		'https://github.com/sourcegit-org/sourcegit/releases/download/v{version}/sourcegit_{version}.win-x64.zip',
		'https://github.com/sourcegit-org/sourcegit/releases/download/v{version}/sourcegit_{version}.win-arm64.zip',
	],
});
