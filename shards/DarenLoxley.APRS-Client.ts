export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '2E0LXY',
		repo: 'APRS-Client',
	},
	urls: [
		'https://github.com/2E0LXY/APRS-Client/releases/download/v{version}/APRSNET.Desktop.Setup.{version}.exe',
	],
});
