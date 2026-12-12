export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://geekuninstaller.com/download',
		regex: /<b>(\d+(?:\.\d+)+)<\/b>\s*\[\d{1,2} [A-Za-z]+ \d{4}\]/i,
	},
	urls: ['https://geekuninstaller.com/geek.zip'],
	replace: true,
});
