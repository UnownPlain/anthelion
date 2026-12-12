export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'artraweditor',
		repo: 'ART',
	},
	urls: [
		'https://github.com/artraweditor/ART/releases/download/{version}/ART_{version}_Win64.exe',
		'https://github.com/artraweditor/ART/releases/download/{version}/ART_{version}_Windows_arm64.exe',
	],
});
