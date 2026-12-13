export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aardappel',
		repo: 'lobster',
	},
	urls: [
		{
			url: 'https://github.com/aardappel/lobster/releases/download/v{version}/lobster_windows_release.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});
