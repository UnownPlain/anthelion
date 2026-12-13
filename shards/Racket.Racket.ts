export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.racket-lang.org/all-versions.html',
		regex: /href=["']?[^"']*?racket[._-]v?(\d+(?:\.\d+)+)\.html/i,
	},
	urls: [
		{
			url: 'https://download.racket-lang.org/releases/{version}/installers/racket-{version}-x86_64-win32-cs.exe',
			overrides: { Architecture: 'x64' },
		},
		{
			url: 'https://download.racket-lang.org/releases/{version}/installers/racket-{version}-arm64-win32-cs.exe',
			overrides: { Architecture: 'arm64' },
		},
	],
});
