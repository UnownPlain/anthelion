export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oxc-project',
		repo: 'oxc',
		method: 'api-list',
		tagRegex: /^oxlint_v/,
		assetRegex: /^oxlint-(?:i686|x86_64|aarch64)-pc-windows-msvc\.zip$/i,
	},
});
