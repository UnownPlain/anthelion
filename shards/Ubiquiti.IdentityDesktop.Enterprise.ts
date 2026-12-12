export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.uid.ui.com/?app=UI-DESKTOP-WINDOWS-MSI'],
		regex: /\/uid-ui-desktop-app-msi\/[a-f0-9]+-windows-(\d+(?:\.\d+)+)-[a-f0-9-]+\.msi$/i,
		maxRedirects: 2,
	},
});
