export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mikrotik.com/download/winbox',
		regex: /download\.mikrotik\.com\/routeros\/winbox\/(\d+(?:\.\d+)+)\/WinBox_Windows\.zip/i,
	},
	urls: [
		'https://download.mikrotik.com/routeros/winbox/{version}/WinBox_Windows.zip',
		'https://download.mikrotik.com/routeros/winbox/{version}/WinBox_Windows_arm64.zip',
	],
	releaseNotes: {
		source: 'plain-text',
		sourceUrl: 'https://download.mikrotik.com/routeros/winbox/{version}/CHANGELOG',
		cleanup: false,
	},
});
