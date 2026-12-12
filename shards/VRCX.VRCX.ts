export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vrcx-team',
		repo: 'VRCX',
	},
	urls: [
		'https://github.com/vrcx-team/VRCX/releases/download/v{version}/VRCX_{version}_Setup_x64.exe',
	],
});
