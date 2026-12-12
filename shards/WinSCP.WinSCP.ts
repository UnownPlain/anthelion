export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		project: 'winscp',
		regex: /\/WinSCP-(\d+(?:\.\d+)+)-Setup\.exe(?:[?#]|$)/i,
	},
	urls: [
		'https://sourceforge.net/projects/winscp/files/WinSCP/{version}/WinSCP-{version}-Setup.exe/download',
		'https://sourceforge.net/projects/winscp/files/WinSCP/{version}/WinSCP-{version}.msi/download',
	],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://winscp.net/docs/history',
		regex: Anthelion.htmlRegex`<h2 id="${version}">[^<]*</h2>(?:(?!</section>)[\s\S])*?</header>([\s\S]*?)(?=<div class="promo-block">|</section>)`,
		releaseNotesUrl: 'https://winscp.net/eng/docs/history#{version}',
		cleanup: false,
	}),
});
