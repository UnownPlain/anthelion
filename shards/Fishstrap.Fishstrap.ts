export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fishstrap',
		repo: 'fishstrap',
	},
	urls: ['https://github.com/fishstrap/fishstrap/releases/download/v{version}/Fishstrap.exe'],
});
