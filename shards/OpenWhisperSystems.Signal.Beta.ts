export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://updates.signal.org/desktop/beta.yml',
	},
	urls: ['https://updates.signal.org/desktop/signal-desktop-beta-win-{version}.exe'],
});
