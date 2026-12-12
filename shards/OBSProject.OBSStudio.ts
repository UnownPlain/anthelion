export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'obsproject',
		repo: 'obs-studio',
	},
	urls: [
		'https://github.com/obsproject/obs-studio/releases/download/{version}/OBS-Studio-{version}-Windows-x64-Installer.exe',
		'https://github.com/obsproject/obs-studio/releases/download/{version}/OBS-Studio-{version}-Windows-x64.zip',
		'https://github.com/obsproject/obs-studio/releases/download/{version}/OBS-Studio-{version}-Windows-arm64.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
