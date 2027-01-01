export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AOMediaCodec',
		repo: 'libavif',
	},
	urls: [
		'https://github.com/AOMediaCodec/libavif/releases/download/v{version}/windows-artifacts.zip',
	],
});
