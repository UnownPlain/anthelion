export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/hovancik/stretchly/releases/latest/download/latest.yml',
	},
});
