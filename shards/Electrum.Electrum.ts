export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://electrum.org/#download',
		regex: /href=.*?electrum[._-](\d+(?:\.\d+)+)[._-]setup\.exe/i,
	},
	urls: ['https://download.electrum.org/{version}/electrum-{version}-setup.exe'],
});
