export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ntn.dev/latest.txt',
		regex: /^v?(\d+(?:\.\d+)+)$/i,
	},
	urls: ['https://ntn.dev/releases/v{version}/ntn-x86_64-pc-windows-msvc.zip'],
});
