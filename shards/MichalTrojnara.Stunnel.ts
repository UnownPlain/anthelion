export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stunnel.org/downloads.html',
		regex: /href=.*?stunnel[._-]v?(\d+(?:\.\d+)+)\.t/i,
	},
	urls: ['https://www.stunnel.org/downloads/stunnel-{version}-win64-installer.exe'],
});
