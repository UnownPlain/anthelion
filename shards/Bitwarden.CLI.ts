export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bitwarden',
		repo: 'clients',
		method: 'api-list',
		tagRegex: /^cli-v/,
	},
	urls: [
		'https://github.com/bitwarden/clients/releases/download/cli-v{version}/bw-bit-windows-{version}.zip',
	],
});
