export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aristocratos',
		repo: 'btop4win',
	},
	urls: ['https://github.com/aristocratos/btop4win/releases/download/v{version}/btop4win-x64.zip'],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
