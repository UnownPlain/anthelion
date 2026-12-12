export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://downloads.mongodb.org/mongocli/mongodb-atlas-cli.json',
		path: 'version',
	},
	urls: ['https://fastdl.mongodb.org/mongocli/mongodb-atlas-cli_{version}_windows_x86_64.msi'],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: '{data.release_notes_link}',
		regex: Anthelion.htmlRegex`<h2\b[^>]*>Atlas CLI ${version}(?=\s*<)[\s\S]*?</h2>\s*(?:<p\b[^>]*>Released [^<]*</p>\s*)?([\s\S]*?)(?=<h2\b|</article>)`,
		releaseNotesUrl:
			'https://www.mongodb.com/docs/atlas/cli/current/atlas-cli-changelog/#atlas-cli-{version|.|}',
		cleanup: false,
	}),
});
