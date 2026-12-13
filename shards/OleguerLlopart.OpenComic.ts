export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ollm',
		repo: 'OpenComic',
	},
	urls: [
		{
			url: 'https://github.com/ollm/OpenComic/releases/download/v{version}/OpenComic.Setup.{version}.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
