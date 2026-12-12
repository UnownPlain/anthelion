export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vladimiry',
		repo: 'ElectronMail',
	},
	urls: [
		'https://github.com/vladimiry/ElectronMail/releases/download/v{version}/electron-mail-{version}-windows-x64-nsis-installer.exe',
		'https://github.com/vladimiry/ElectronMail/releases/download/v{version}/electron-mail-{version}-windows-arm64-nsis-installer.exe',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
