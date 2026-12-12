export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'drawpile',
		repo: 'Drawpile',
	},
	urls: [
		'https://github.com/drawpile/Drawpile/releases/download/{version}/Drawpile-{version}-x86.msi',
		'https://github.com/drawpile/Drawpile/releases/download/{version}/Drawpile-{version}-x86_64.msi',
		'https://github.com/drawpile/Drawpile/releases/download/{version}/Drawpile-{version}-arm64.msi',
	],
});
