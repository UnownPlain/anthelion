export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CorsixTH',
		repo: 'CorsixTH',
	},
	urls: ['https://github.com/CorsixTH/CorsixTH/releases/download/v{version}/CorsixTHInstaller.exe'],
});
