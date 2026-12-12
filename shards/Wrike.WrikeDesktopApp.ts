export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.wrike.com/frontend/electron-app/changelog.json',
		path: '0.version',
	},
	urls: ['https://dl.wrike.com/download/WrikeDesktopApp_64.v{version}.msi'],
});
