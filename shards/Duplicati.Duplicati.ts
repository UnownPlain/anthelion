export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'duplicati',
		repo: 'duplicati',
		tagRegex: /_.*$/,
	},
	urls: [
		'https://github.com/duplicati/duplicati/releases/download/{github.rawTag}/duplicati-{github.tag}-win-x86-gui.msi',
		'https://github.com/duplicati/duplicati/releases/download/{github.rawTag}/duplicati-{github.tag}-win-x64-gui.msi',
		'https://github.com/duplicati/duplicati/releases/download/{github.rawTag}/duplicati-{github.tag}-win-arm64-gui.msi',
	],
});
