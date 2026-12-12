export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://basecamp.com/desktop/latest.yml',
	},
	ignoreOtherPrs: true,
});
