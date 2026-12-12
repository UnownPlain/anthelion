export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'd4vid87',
		repo: 'tempest-radar',
	},
	urls: ['https://github.com/d4vid87/tempest-radar/releases/download/v{version}/TempestRadar.exe'],
});
