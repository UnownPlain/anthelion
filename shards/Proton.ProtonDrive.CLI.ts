export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://proton.me/download/drive/cli/version.json',
		path: 'Releases.0.Version',
	},
	urls: [
		'https://proton.me/download/drive/cli/{version}/windows-x64/proton-drive.exe',
		'https://proton.me/download/drive/cli/{version}/windows-arm64/proton-drive.exe',
	],
});
