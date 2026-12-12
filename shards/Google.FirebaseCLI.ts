export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'firebase',
		repo: 'firebase-tools',
	},
	urls: [
		'https://github.com/firebase/firebase-tools/releases/download/v{version}/firebase-tools-win.exe',
	],
});
