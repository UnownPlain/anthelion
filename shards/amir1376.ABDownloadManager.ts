export default defineShard({
	strategy: 'github-release',
	github: { owner: 'amir1376', repo: 'ab-download-manager' },
	urls: [
		'https://github.com/amir1376/ab-download-manager/releases/download/v{version}/ABDownloadManager_{version}_windows_x64.exe',
		'https://github.com/amir1376/ab-download-manager/releases/download/v{version}/ABDownloadManager_{version}_windows_arm64.exe',
	],
});
