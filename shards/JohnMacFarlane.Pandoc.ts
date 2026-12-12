export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jgm',
		repo: 'pandoc',
	},
	urls: [
		'https://github.com/jgm/pandoc/releases/download/{version}/pandoc-{version}-windows-x86_64.msi',
		'https://github.com/jgm/pandoc/releases/download/{version}/pandoc-{version}-windows-x86_64.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
