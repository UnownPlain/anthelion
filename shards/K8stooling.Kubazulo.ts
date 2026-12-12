export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'k8stooling',
		repo: 'kubazulo',
	},
	urls: ['https://github.com/k8stooling/kubazulo/releases/download/v{version}/kubazulo.exe'],
});
