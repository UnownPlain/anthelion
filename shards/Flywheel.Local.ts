export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://cdn.localwp.com/stable/latest/windows'],
		regex: /local[._-]v?(\d+(?:\.\d+)+)[._-]windows\.exe/i,
	},
	releaseNotes: {
		source: 'json',
		nestedSource: 'html',
		sourceUrl: 'https://getflywheel.github.io/local-releases/index.json',
		path: '0.body',
		releaseNotesUrl: 'https://localwp.com/releases/{version}',
	},
});
