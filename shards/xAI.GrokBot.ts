export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api2.cursor.sh/updates/api/update/win32-x64/sand/0.0.0/stable',
		path: 'version',
	},
	urls: [
		'https://downloads.cursor.com/grokbot/stable/win32-x64/{version}/Grok_Bot_{version}_Setup.exe',
		'https://downloads.cursor.com/grokbot/stable/win32-arm64/{version}/Grok_Bot_{version}_Setup.exe',
	],
});
