export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'irbis-sh',
		repo: 'zen-desktop',
	},
	urls: [
		'https://github.com/irbis-sh/zen-desktop/releases/download/v{version}/Zen-amd64-installer.exe',
		'https://github.com/irbis-sh/zen-desktop/releases/download/v{version}/Zen-arm64-installer.exe',
	],
});
