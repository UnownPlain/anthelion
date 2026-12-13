export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'activescott',
		repo: 'lessmsi',
	},
	urls: [
		{
			url: 'https://github.com/activescott/lessmsi/releases/download/v{version}/lessmsi-v{version}.zip',
			overrides: { Architecture: 'x86' },
		},
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
