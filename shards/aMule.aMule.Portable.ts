export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amule-project',
		repo: 'amule',
	},
	urls: [
		'https://github.com/amule-project/amule/releases/download/{version}/aMule-{version}-Windows-x64.zip',
		'https://github.com/amule-project/amule/releases/download/{version}/aMule-{version}-Windows-arm64.zip',
	],
});
