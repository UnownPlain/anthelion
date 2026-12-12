export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mpvnet-player',
		repo: 'mpv.net',
	},
	urls: [
		'https://github.com/mpvnet-player/mpv.net/releases/download/v{version}/mpv.net-v{version}-setup-x64.exe',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
