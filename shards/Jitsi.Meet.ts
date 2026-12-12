export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/jitsi/jitsi-meet-electron/releases/latest/download/latest.yml',
	},
});
