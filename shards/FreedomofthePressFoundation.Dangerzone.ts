export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'freedomofpress',
		repo: 'dangerzone',
	},
	urls: [
		'https://github.com/freedomofpress/dangerzone/releases/download/v{version}/Dangerzone-{version}.msi',
	],
});
