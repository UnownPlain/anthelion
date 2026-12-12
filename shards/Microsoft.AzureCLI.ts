export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://aka.ms/installazurecliwindowsx64'],
		regex: /azure-cli-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: ['https://azcliprod.blob.core.windows.net/msi/azure-cli-{version}-x64.msi'],
	releaseNotes: {
		source: 'markdown',
		sourceUrl:
			'https://raw.githubusercontent.com/MicrosoftDocs/azure-docs-cli/refs/heads/main/docs-ref-conceptual/Latest-version/release-notes-azure-cli.md',
		releaseNotesUrl: 'https://learn.microsoft.com/en-us/cli/azure/release-notes-azure-cli',
		characterLimit: 5000,
	},
});
