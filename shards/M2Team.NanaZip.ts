export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'M2Team',
		repo: 'NanaZip',
	},
	urls: [
		'https://github.com/M2Team/NanaZip/releases/download/{version}/NanaZip_{version}.msixbundle',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
