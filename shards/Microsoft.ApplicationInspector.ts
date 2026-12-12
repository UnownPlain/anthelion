export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'ApplicationInspector',
	},
	urls: [
		'https://github.com/microsoft/ApplicationInspector/releases/download/v{version}/ApplicationInspector_win_{version}.zip',
	],
});
