export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://update.shadow.tech/launcher/prod/win/x64/latest.yml',
	},
});
