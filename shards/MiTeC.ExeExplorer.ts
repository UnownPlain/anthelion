export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mitec.cz/xml/vh_exe.xml',
		regex:
			/<VH>\s*<RECORD>\s*<VERSION>(?<version>\d+(?:\.\d+)+)<\/VERSION>(?<notes>[\s\S]*?)<\/RECORD>/i,
	},
	urls: ['https://www.mitec.cz/files/EXE.zip'],
	releaseNotes: ({ captures }) => ({
		releaseNotes: Array.from(
			Anthelion.parseString(captures.notes).matchAll(/<LINE>([^<]+)<\/LINE>/gi),
			([, line]) => line,
		).join('\n'),
		releaseNotesUrl: 'https://www.mitec.cz/mee.html#vh',
	}),
	replace: true,
});
