export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jedisct1',
		repo: 'minisign',
	},
	urls: [
		'https://github.com/jedisct1/minisign/releases/download/{version}/minisign-{version}-win64.zip',
	],
});
