export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SaladTechnologies',
		repo: 'salad-applications',
	},
	urls: [
		{
			url: 'https://github.com/SaladTechnologies/salad-applications/releases/download/{version}/Salad-{version}.exe',
			overrides: { Architecture: 'x64' },
		},
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
