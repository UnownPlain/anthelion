export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.linphone.org/releases/windows/RELEASE',
		regex: /Linphone-(\d+(?:\.\d+)+)-win64\.exe/i,
	},
	urls: ['https://download.linphone.org/releases/windows/app/Linphone-{version}-win64.exe'],
});
