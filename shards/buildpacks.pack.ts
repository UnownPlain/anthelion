export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'buildpacks',
		repo: 'pack',
	},
	urls: [
		'https://github.com/buildpacks/pack/releases/download/v{version}/pack-v{version}-windows.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
