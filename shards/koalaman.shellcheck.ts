export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'koalaman',
		repo: 'shellcheck',
	},
	urls: [
		'https://github.com/koalaman/shellcheck/releases/download/v{version}/shellcheck-v{version}.zip',
	],
});
