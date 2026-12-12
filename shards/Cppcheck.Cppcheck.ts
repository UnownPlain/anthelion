export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cppcheck-opensource',
		repo: 'cppcheck',
	},
	urls: [
		'https://github.com/cppcheck-opensource/cppcheck/releases/download/{version}/cppcheck-{version}-x64-Setup.msi',
	],
});
