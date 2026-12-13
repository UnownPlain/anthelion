export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: {
		id: 105_222,
	},
	urls: [
		'https://download.microsoft.com/download/143fe9b7-9e20-4683-961e-656261c16943/OneLake_{version}.msix',
		{
			url: 'https://download.microsoft.com/download/143fe9b7-9e20-4683-961e-656261c16943/OneLake_{version}.msix?p',
			overrides: { Architecture: 'x64' },
		},
	],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://learn.microsoft.com/fabric/onelake/onelake-file-explorer-release-notes',
		regex: Anthelion.htmlRegex`(?:<h2\b[^>]*>[^<]*\(v\s*${version}\)\s*</h2>|<h3\b[^>]*>\s*v\s*${version}\s+-[^<]*</h3>)([\s\S]*?)(?=<h2\b|<h3\b[^>]*>\s*v\s*\d|</div>)`,
		cleanup: false,
	}),
});
