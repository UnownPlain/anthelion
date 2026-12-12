export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/agata/dl.biscuit/releases/latest/download/latest.yml',
	},
});
