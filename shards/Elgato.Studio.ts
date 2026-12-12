export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gc-updates.elgato.com/windows/estw-update/final/app-version-check.json.php',
		path: 'Manual.Version',
	},
	urls: ['Manual.fileURLs.x86_64', 'Manual.fileURLs.arm64'],
	releaseNotes: {
		source: 'json',
		nestedSource: 'html',
		sourceUrl: 'https://gc-updates.elgato.com/windows/estw-update/final/app-version-check.json.php',
		path: 'Manual.ReleaseNotes.en',
	},
});
