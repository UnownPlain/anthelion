export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://svtplay-dl.se/archive/',
		regex:
			/href=["']https:\/\/svtplay-dl\.se\/download\/(\d+(?:\.\d+)+)\/svtplay-dl-amd64\.zip["']/i,
	},
	urls: ['https://svtplay-dl.se/download/{version}/svtplay-dl-amd64.zip'],
	releaseNotes: {
		source: 'html',
		sourceUrl: 'https://svtplay-dl.se/{version}',
		regex: /<div class="md-content">([\s\S]*?)<\/div>/i,
		cleanup: false,
	},
});
