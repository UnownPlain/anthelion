export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Arelle',
		repo: 'Arelle',
	},
	urls: [
		'https://github.com/Arelle/Arelle/releases/download/{version}/arelle-win-{version}.exe',
		{
			url: 'https://github.com/Arelle/Arelle/releases/download/{version}/arelle-win-{version}.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});
