export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://bay12games.com/dwarves/dev_release.rss',
		regex:
			/<title>(?<releaseDate>\d{4}-\d{2}-\d{2}): DF (?<version>\d+(?:\.\d+)+) Released<\/title>/i,
	},
	urls: ['https://bay12games.com/dwarves/df_{version|.|_}_win.zip'],
	releaseNotes: ({ captures }) => ({
		source: 'html',
		sourceUrl: 'https://bay12games.com/dwarves/index.html',
		regex: Anthelion.htmlRegex`<li id="${Anthelion.parseString(captures.releaseDate)}" class="dev_progress">\s*<span class="date">[^<]+</span>\s*<img\b[^>]*>\s*((?:(?!<li\s+id=)[\s\S])*?)</li>\s*<li id="R${Anthelion.parseString(captures.releaseDate)}"`,
		releaseNotesUrl: 'https://bay12games.com/dwarves/index.html#{captures.releaseDate}',
		cleanup: false,
	}),
});
