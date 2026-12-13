export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zen-browser',
		repo: 'desktop',
	},
	urls: [
		{
			url: 'https://github.com/zen-browser/desktop/releases/download/{version}/zen.installer.exe',
			overrides: { Architecture: 'x64' },
		},
		'https://github.com/zen-browser/desktop/releases/download/{version}/zen.installer-arm64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://zen-browser.app/release-notes/#{version}',
	},
});
