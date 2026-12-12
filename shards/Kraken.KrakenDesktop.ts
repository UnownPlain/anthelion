export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://desktop-downloads.kraken.com/latest.json',
		path: 'version',
	},
	urls: ['https://desktop-downloads.kraken.com/{data.revision}/KrakenDesktopInstaller.msi'],
});
