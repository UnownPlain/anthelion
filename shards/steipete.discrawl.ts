export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openclaw',
		repo: 'discrawl',
	},
	urls: [
		'https://github.com/openclaw/discrawl/releases/download/v{version}/discrawl_{version}_windows_amd64.zip',
		'https://github.com/openclaw/discrawl/releases/download/v{version}/discrawl_{version}_windows_arm64.zip',
	],
});
