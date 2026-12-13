export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.cyberhive.com/connect/release-notes/',
		regex:
			/href=["']https:\/\/pkgs\.cyberhive\.com\/windows\/stable\/cyberhive-connect_(?<version>\d+(?:\.\d+)+)-(?<build>[0-9a-f]+)\.exe["']/i,
	},
	urls: [
		{
			url: 'https://pkgs.cyberhive.com/windows/stable/cyberhive-connect_{version}-{captures.build}.exe',
			overrides: { Architecture: 'x64' },
		},
	],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://docs.cyberhive.com/connect/release-notes/',
		regex: Anthelion.htmlRegex`<h2 id="${version.replaceAll('.', '')}">[\s\S]*?</h2>\s*(?:<p><em>[^<]*</em></p>\s*)?(?:<p>CyberHive Connect release [\s\S]*?</p>\s*)?([\s\S]*?)(?=<h2\b|</article>)`,
		releaseNotesUrl: 'https://docs.cyberhive.com/connect/release-notes/#{version|.|}',
		cleanup: false,
	}),
});
