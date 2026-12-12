export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'freeorion',
		repo: 'freeorion',
	},
	urls: [
		'https://github.com/freeorion/freeorion/releases/download/v{version}/FreeOrion_v{version}_Win32_Setup.exe',
	],
});
