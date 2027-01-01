export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ewhauser',
		repo: 'shuck',
	},
	urls: [
		'https://github.com/ewhauser/shuck/releases/download/{github.rawTag}/shuck-cli-x86_64-pc-windows-msvc.zip',
	],
});
