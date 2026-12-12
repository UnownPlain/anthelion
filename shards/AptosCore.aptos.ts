export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aptos-labs',
		repo: 'aptos-core',
		method: 'api-list',
		tagRegex: /^aptos-cli-v/,
	},
	urls: [
		'https://github.com/aptos-labs/aptos-core/releases/download/aptos-cli-v{version}/aptos-cli-{version}-Windows-x86_64.zip',
	],
});
