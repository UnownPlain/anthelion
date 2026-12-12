export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'VFSForGit',
	},
	urls: [
		'https://github.com/microsoft/VFSForGit/releases/download/v{version}/SetupGVFS.{version}.exe',
	],
});
