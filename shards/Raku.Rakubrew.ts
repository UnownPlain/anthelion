export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://rakubrew.org/?platform=win',
		regex: /v(\d+)<\/span>\s+\+----------v/i,
	},
	urls: ['https://rakubrew.org/win/rakubrew.exe'],
});
