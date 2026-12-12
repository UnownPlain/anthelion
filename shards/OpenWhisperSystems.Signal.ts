export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://updates.signal.org/desktop/latest.yml',
	},
	urls: ['https://updates.signal.org/desktop/signal-desktop-win-{version}.exe'],
});
