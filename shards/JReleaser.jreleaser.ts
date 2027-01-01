export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jreleaser',
		repo: 'jreleaser',
	},
	urls: [
		'https://github.com/jreleaser/jreleaser/releases/download/v{version}/jreleaser-installer-{version}-windows-x86_64.msi',
	],
});
