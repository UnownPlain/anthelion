export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Genymobile',
		repo: 'scrcpy',
	},
	urls: [
		'https://github.com/Genymobile/scrcpy/releases/download/v{version}/scrcpy-win32-v{version}.zip',
		'https://github.com/Genymobile/scrcpy/releases/download/v{version}/scrcpy-win64-v{version}.zip',
		'https://github.com/Genymobile/scrcpy/releases/download/v{version}/scrcpy-winarm64-v{version}.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
