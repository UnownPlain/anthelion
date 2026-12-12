export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.scummvm.org/downloads/',
		regex: /href=.*?scummvm[._-]v?(\d+(?:\.\d+)+)\.t/i,
	},
	urls: ['https://downloads.scummvm.org/frs/scummvm/{version}/scummvm-{version}-win32.exe'],
});
