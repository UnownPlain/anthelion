export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://uk.yamaha.com/en/support/updates/yamaha-steinberg-usb-driver-for-win.html',
		regex:
			/<h1\b[^>]*\bid=["']d(?<downloadId>\d+)["'][^>]*>Yamaha Steinberg USB Driver V(?<version>\d+(?:\.\d+)+) for Windows\b/i,
	},
	urls: ['https://data.yamaha.com/download/files/{captures.downloadId}/'],
});
