export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JvanKatwijk',
		repo: 'qt-dab',
	},
	urls: [
		'https://github.com/JvanKatwijk/qt-dab/releases/download/{version}/setup-qt-dab-{version}.exe',
	],
	versionRemove: "qt-dab-"
});
