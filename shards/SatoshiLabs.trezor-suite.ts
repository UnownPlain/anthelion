export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/trezor/trezor-suite/releases/latest/download/latest.yml',
	},
});
