export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AppleWin',
		repo: 'AppleWin',
	},
	urls: ['https://github.com/AppleWin/AppleWin/releases/download/v{version}/AppleWin{version}.zip'],
});
