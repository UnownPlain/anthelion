export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alacritty',
		repo: 'alacritty',
	},
	urls: [
		'https://github.com/alacritty/alacritty/releases/download/v{version}/Alacritty-v{version}-installer.msi',
	],
});
