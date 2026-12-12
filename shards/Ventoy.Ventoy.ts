export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ventoy',
		repo: 'Ventoy',
	},
	urls: [
		'https://github.com/ventoy/Ventoy/releases/download/v{version}/ventoy-{version}-windows.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
