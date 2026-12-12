export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shinovon',
		repo: 'KEmulator',
	},
	urls: [
		'https://github.com/shinovon/KEmulator/releases/download/v{version}/kemnnmod.v{version}.nojre.zip',
	],
});
