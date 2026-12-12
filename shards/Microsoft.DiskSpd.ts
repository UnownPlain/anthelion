export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'diskspd',
	},
	urls: ['https://github.com/microsoft/diskspd/releases/download/v{version}/DiskSpd.ZIP'],
});
