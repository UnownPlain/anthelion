export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MicaForEveryone',
		repo: 'MicaForEveryone',
	},
	urls: [
		'https://github.com/MicaForEveryone/MicaForEveryone/releases/download/{version}/bundle.msixbundle',
	],
});
