export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amule-org',
		repo: 'amule',
	},
	urls: [
		'https://github.com/amule-org/amule/releases/download/{version}/aMule-{version}-Windows-x64.zip',
		'https://github.com/amule-org/amule/releases/download/{version}/aMule-{version}-Windows-arm64.zip',
	],
});
