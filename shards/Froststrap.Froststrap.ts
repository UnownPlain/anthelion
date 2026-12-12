export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Froststrap',
		repo: 'Froststrap',
	},
	urls: [
		'https://github.com/Froststrap/Froststrap/releases/download/v{version}/Froststrap-windows-x64.msi',
	],
});
