export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ente-io',
		repo: 'ente',
		method: 'api-list',
		tagRegex: /^auth-v/,
		perPage: 50,
	},
	urls: [
		'https://github.com/ente-io/ente/releases/download/auth-v{version}/ente-auth-v{version}-installer.exe',
	],
});
