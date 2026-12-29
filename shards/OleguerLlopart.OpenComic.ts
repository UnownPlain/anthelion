export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ollm',
		repo: 'OpenComic',
	},
	urls: [
		'https://github.com/ollm/OpenComic/releases/download/v{version}/OpenComic.Setup.{version}.exe',
		'https://github.com/ollm/OpenComic/releases/download/v{version}/OpenComic.Setup.{version}.arm64.exe',
	],
});
