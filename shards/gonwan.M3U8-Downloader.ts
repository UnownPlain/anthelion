export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gonwan',
		repo: 'm3u8-downloader',
	},
	urls: [
		'https://github.com/gonwan/m3u8-downloader/releases/download/v{version}/m3u8downloader-v{version}-win32-x64.zip',
	],
});
