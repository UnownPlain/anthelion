export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lightspark',
		repo: 'lightspark',
	},
	urls: [
		'https://github.com/lightspark/lightspark/releases/download/{version}/Lightspark-v{version}-Installer-win64.exe',
	],
});
