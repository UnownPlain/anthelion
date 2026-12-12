export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lukaslangrock',
		repo: 'ShutdownTimerClassic',
	},
	urls: [
		'https://github.com/lukaslangrock/ShutdownTimerClassic/releases/download/v{version}/ShutdownTimerClassic_v{version}.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
