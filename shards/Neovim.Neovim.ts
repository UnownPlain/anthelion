export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'neovim',
		repo: 'neovim',
	},
	urls: [
		'https://github.com/neovim/neovim/releases/download/v{version}/nvim-win64.msi',
		'https://github.com/neovim/neovim/releases/download/v{version}/nvim-win-arm64.msi',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
