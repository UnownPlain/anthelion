export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zlib-ng',
		repo: 'zlib-ng',
	},
	urls: [
		'https://github.com/zlib-ng/zlib-ng/releases/download/{version}/zlib-ng-win-x86.zip',
		'https://github.com/zlib-ng/zlib-ng/releases/download/{version}/zlib-ng-win-x86-64.zip',
		'https://github.com/zlib-ng/zlib-ng/releases/download/{version}/zlib-ng-win-arm64.zip',
	],
});
