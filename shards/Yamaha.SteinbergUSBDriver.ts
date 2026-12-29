export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://asia-oceania.yamaha.com/en/support/updates/yamaha-steinberg-usb-driver-for-win.html',
		regex:
			/<h1\b[^>]*\bid=["']d(?<downloadId>\d+)["'][^>]*>Yamaha Steinberg USB Driver V(?<version>\d+(?:\.\d+)+)(?<revision>(?:-\d+)?) for Windows\b/i,
	},
	// Yamaha reissues the same installed version under a new download ID.
	state: { source: 'value', value: '{captures.downloadId}' },
	skipPrCheck: true,
	replace: ({ captures }) => Boolean(captures.revision),
	urls: ['https://data.yamaha.com/download/files/{captures.downloadId}/'],
});
