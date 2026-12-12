export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RPTools',
		repo: 'maptool',
	},
	urls: ['https://github.com/RPTools/maptool/releases/download/{version}/MapTool-{version}.msi'],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
