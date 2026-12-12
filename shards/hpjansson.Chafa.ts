export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hpjansson',
		repo: 'chafa',
	},
	urls: ['https://hpjansson.org/chafa/releases/static/chafa-{version}-1-x86_64-windows.zip'],
});
