export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'emoacht',
		repo: 'Monitorian',
		method: 'api-latest',
	},
	versionRemove: '-Installer',
});
