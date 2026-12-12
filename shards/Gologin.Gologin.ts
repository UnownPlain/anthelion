export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://releases.gologin.com/latest.yml',
	},
});
