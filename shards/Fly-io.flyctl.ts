export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'superfly',
		repo: 'flyctl',
	},
	urls: [
		'https://github.com/superfly/flyctl/releases/download/v{version}/flyctl_{version}_Windows_x86_64.zip',
		'https://github.com/superfly/flyctl/releases/download/v{version}/flyctl_{version}_Windows_arm64.zip',
	],
});
