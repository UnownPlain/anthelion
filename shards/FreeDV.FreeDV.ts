export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'freedv',
		repo: 'freedv-gui',
	},
	urls: [
		'https://github.com/drowe67/freedv-gui/releases/download/v{version}/FreeDV-{version}-windows-x86_64.exe',
		'https://github.com/drowe67/freedv-gui/releases/download/v{version}/FreeDV-{version}-windows-aarch64.exe',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
