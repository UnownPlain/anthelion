export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'navidrome',
		repo: 'navidrome',
	},
	urls: [
		'https://github.com/navidrome/navidrome/releases/download/v{version}/navidrome_{version}_windows_386_installer.msi',
		'https://github.com/navidrome/navidrome/releases/download/v{version}/navidrome_{version}_windows_amd64_installer.msi',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
