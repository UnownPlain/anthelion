export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AyuGram',
		repo: 'AyuGramDesktop',
	},
	urls: [
		{
			url: 'https://github.com/AyuGram/AyuGramDesktop/releases/download/v{version}/AyuGram.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});
