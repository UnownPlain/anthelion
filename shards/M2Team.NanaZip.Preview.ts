export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'M2Team',
		repo: 'NanaZip',
		method: 'api-list',
		kind: 'prerelease',
		perPage: 50,
	},
	urls: [
		'https://github.com/M2Team/NanaZip/releases/download/{version}/NanaZipPreview_{version}.msixbundle',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
