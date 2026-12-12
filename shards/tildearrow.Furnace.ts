export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tildearrow',
		repo: 'furnace',
	},
	urls: [
		'https://github.com/tildearrow/furnace/releases/download/v{version}/furnace-{version}-win32.zip',
		'https://github.com/tildearrow/furnace/releases/download/v{version}/furnace-{version}-win64.zip',
	],
});
