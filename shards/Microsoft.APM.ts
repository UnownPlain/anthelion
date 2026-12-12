export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'apm',
	},
	urls: ['https://github.com/microsoft/apm/releases/download/v{version}/apm-windows-x86_64.zip'],
});
