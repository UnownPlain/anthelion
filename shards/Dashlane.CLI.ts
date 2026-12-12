export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dashlane',
		repo: 'dashlane-cli',
	},
	urls: [
		'https://github.com/Dashlane/dashlane-cli/releases/download/v{version}/dcli-win-x64-signed.exe',
	],
});
