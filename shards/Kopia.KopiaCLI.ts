export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/kopia/kopia/releases/latest/download/latest.yml',
	},
	urls: [
		'https://github.com/kopia/kopia/releases/download/v{version}/kopia-{version}-windows-x64.zip',
	],
});
