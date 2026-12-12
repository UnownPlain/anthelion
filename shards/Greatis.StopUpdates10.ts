export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://greatis.com/stopupdates10/',
		regex: /Version:\s*(\d+\.\d+\.\d{4}\.\d+)\s*\(Date:/i,
	},
	urls: ['https://www.greatissoftware.com/stopupdates10.zip'],
	replace: true,
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://greatis.com/stopupdates10/',
		regex: Anthelion.htmlRegex`</b>\s*(?:<br\s*/?>\s*)?Version ${version}\s*(<ul>[\s\S]*?</ul>)`,
		releaseNotesUrl: 'https://greatis.com/stopupdates10/#changelog',
		cleanup: false,
	}),
});
