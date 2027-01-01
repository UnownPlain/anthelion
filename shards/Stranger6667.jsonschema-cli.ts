export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Stranger6667',
		repo: 'jsonschema',
		method: 'api-list',
		tagRegex: /^cli-v/,
		assetRegex: /^jsonschema-cli-(?:x86_64|aarch64)-pc-windows-msvc\.zip$/,
	},
});
