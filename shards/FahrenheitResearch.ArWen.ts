export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'recastsystems',
		repo: 'arwen',
	},
	urls: [
		'https://github.com/recastsystems/arwen/releases/download/v{version}/gpuwm-bridges-v{version}-win-x86_64.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
