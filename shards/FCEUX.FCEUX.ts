export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TASEmulators',
		repo: 'fceux',
	},
	urls: [
		'https://github.com/TASEmulators/fceux/releases/download/v{version}/fceux-{version}-win64-QtSDL.zip',
		'https://github.com/TASEmulators/fceux/releases/download/v{version}/fceux-{version}-win32.zip',
	],
});
