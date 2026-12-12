export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bazelbuild',
		repo: 'bazelisk',
	},
	urls: [
		'https://github.com/bazelbuild/bazelisk/releases/download/v{version}/bazelisk-windows-amd64.exe',
		'https://github.com/bazelbuild/bazelisk/releases/download/v{version}/bazelisk-windows-arm64.exe',
	],
});
