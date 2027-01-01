export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.ladybird.org/releases.json',
		path: 'releases.0.version',
	},
	urls: ['https://download.ladybird.org/windows/{version}/ladybird-{version}-Windows-x64.exe'],
	releaseNotes: {
		source: 'github',
		owner: 'LadybirdBrowser',
		repo: 'ladybird',
		tag: '{version}',
	},
});
