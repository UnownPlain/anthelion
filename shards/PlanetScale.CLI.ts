export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'planetscale',
		repo: 'cli',
	},
	urls: [
		'https://github.com/planetscale/cli/releases/download/v{version}/pscale_{version}_windows_386.zip',
		'https://github.com/planetscale/cli/releases/download/v{version}/pscale_{version}_windows_amd64.zip',
		'https://github.com/planetscale/cli/releases/download/v{version}/pscale_{version}_windows_arm64.zip',
	],
});
