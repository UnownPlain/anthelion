export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://crystalidea.com/speedyfox/release-notes',
		regex: /<h2 class="content-title">\s*Version <u>(\d+(?:\.\d+)+)<\/u>/i,
	},
	urls: ['https://crystalidea.com/downloads/speedyfox.exe'],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://crystalidea.com/speedyfox/release-notes',
		regex: Anthelion.htmlRegex`<h2 class="content-title">\s*Version <u>${version}</u>\s*</h2>\s*<div class="title-meta">[\s\S]*?</div>\s*(<ul class="changes">[\s\S]*?</ul>)`,
		cleanup: false,
	}),
	replace: true,
});
