export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://curl.se/windows/',
		regex: /<b>Build<\/b>:\s+(?<version>\d+\.\d+\.\d+)_(?<build>\d+)\s*<br\s*\/?>/i,
	},
	version: '{version}.{captures.build}',
	urls: [
		'https://curl.se/windows/dl-{version}_{captures.build}/curl-{version}_{captures.build}-win64-mingw.zip',
		'https://curl.se/windows/dl-{version}_{captures.build}/curl-{version}_{captures.build}-win64a-mingw.zip',
	],
	releaseNotes: {
		source: 'html',
		sourceUrl: 'https://curl.se/ch/{version}.html',
		regex:
			/(<p>\s*(?:Changes|Bugfixes):\s*<ul class="(?:changes|bugfixes)">[\s\S]*?)(?=<h2>\s*Further\s*<\/h2>)/i,
		releaseNotesUrl: 'https://curl.se/ch/{version}.html',
		cleanup: false,
	},
});
