export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mozilla',
		repo: 'mozregression',
	},
	urls: [
		'https://github.com/mozilla/mozregression/releases/download/{version}/mozregression-gui-signed.exe',
	],
});
