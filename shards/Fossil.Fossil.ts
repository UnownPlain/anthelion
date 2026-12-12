export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.fossil-scm.org/home/uv/download.js',
		regex: /"title":\s*?"Version (\d+(?:\.\d+)+)\s*?\(/i,
	},
	urls: [
		'https://fossil-scm.org/home/uv/fossil-w64-{version}.zip',
		'https://fossil-scm.org/home/uv/fossil-w32-{version}.zip',
	],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://fossil-scm.org/home/doc/trunk/www/changes.wiki#v{version|.|_}',
		regex: Anthelion.htmlRegex`<h2 id="v${version.replaceAll('.', '_')}">[^<]*</h2>\s*(<(?:ol|ul)\b[\s\S]*?)(?=<h2\b|</div>)`,
		cleanup: false,
	}),
});
