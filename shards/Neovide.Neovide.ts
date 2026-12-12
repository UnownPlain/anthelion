export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'neovide',
		repo: 'neovide',
	},
	urls: ['https://github.com/neovide/neovide/releases/download/{version}/neovide.msi'],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
