export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sqlite.org/download.html',
		regex:
			/DLL for Windows x64, SQLite version ([\d.]+)\.[\s\S]*?(?<year>\d+)\/sqlite-tools-win-x64-(?<encoded>\d+)/i,
	},
	urls: [
		'https://www.sqlite.org/{captures.year}/sqlite-tools-win-x64-{captures.encoded}.zip',
		'https://www.sqlite.org/{captures.year}/sqlite-tools-win-arm64-{captures.encoded}.zip',
	],
});
