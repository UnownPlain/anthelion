export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/pingdotgg/t3code/releases/latest/download/latest.yml',
	},
});
