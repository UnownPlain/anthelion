export default defineShard({
	strategy: 'static',
	state: {
		source: 'response-header',
		url: 'https://skyvex.org/downloads/SkyvexWebcamUploader.zip',
		header: 'etag',
	},
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://skyvex.org/downloads/SkyvexWebcamUploader.zip',
			nestedInstallerMatches: ['SkyvexWebcam.exe'],
		},
	],
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://skyvex.org/',
	},
});
