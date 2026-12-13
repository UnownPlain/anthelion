export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dl.google.com/android/repository/repository2-1.xml',
		regex: /path="platform-tools"[\s\S]*?<url>platform-tools_r(\d+(?:\.\d+)+)-win\.zip<\/url>/i,
	},
	urls: [
		{
			url: 'https://dl.google.com/android/repository/platform-tools_r{version}-win.zip',
			overrides: { Architecture: 'x64' },
		},
	],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://developer.android.com/tools/releases/platform-tools',
		regex: Anthelion.htmlRegex`<h4\b[^>]*>\s*${version}(?:\s+\([^<]*\))?\s*</h4>([\s\S]*?)(?=<h[234]\b|</article>|</devsite-content-footer>)`,
		cleanup: false,
	}),
});
