export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hadolint',
		repo: 'hadolint',
	},
	urls: [
		'https://github.com/hadolint/hadolint/releases/download/v{version}/hadolint-windows-x86_64.exe',
	],
});
