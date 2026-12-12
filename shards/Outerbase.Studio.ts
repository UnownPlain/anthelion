export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/outerbase/studio-desktop/releases/latest/download/latest.yml',
	},
});
