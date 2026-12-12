export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'UpliftGames',
		repo: 'wally',
	},
	urls: [
		'https://github.com/UpliftGames/wally/releases/download/v{version}/wally-v{version}-win64.zip',
	],
});
