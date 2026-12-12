export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mitec.cz/wp/mee/',
		regex:
			/class="changelog-scroll-wrapper"[^>]*>\s*<table\b[^>]*>\s*<tr>\s*<td\b[^>]*>\s*<font\b[^>]*>\s*<b>(\d+(?:\.\d+)+)<\/b>/i,
	},
	urls: ['https://www.mitec.cz/wp/files/EXE.zip'],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://www.mitec.cz/wp/mee/#vh',
		regex: Anthelion.htmlRegex`(<tr>\s*<td\b[^>]*>\s*<font\b[^>]*>\s*<b>${version}</b>\s*</font>\s*</td>\s*<td\b[^>]*>[\s\S]*?</td>\s*</tr>\s*<tr>\s*<td\b[^>]*>\s*<table\b[\s\S]*?</table>\s*</td>\s*</tr>)`,
		characterLimit: 8000,
	}),
	replace: true,
});
