export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'uncrustify',
		repo: 'uncrustify',
	},
	urls: [
		'https://github.com/uncrustify/uncrustify/releases/download/uncrustify-{version}/uncrustify-{version}_f-win64.zip',
		'https://github.com/uncrustify/uncrustify/releases/download/uncrustify-{version}/uncrustify-{version}_f-win32.zip',
	],
	versionRemove: 'uncrustify-',
});
