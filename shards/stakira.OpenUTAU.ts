export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://github.com/stakira/OpenUtau/releases/latest/download/appcast.win-x64-installer.xml',
		regex: /sparkle:version="(?<version>[^"]+)"/i,
	},
	urls: [
		'https://github.com/stakira/OpenUtau/releases/download/{version}/OpenUtau-win-x64.exe',
		'https://github.com/stakira/OpenUtau/releases/download/{version}/OpenUtau-win-arm64.exe',
	],
	releaseNotes: {
		source: 'github',
		owner: 'stakira',
		repo: 'OpenUtau',
		tag: '{version}',
		cleanup: true,
	},
});
