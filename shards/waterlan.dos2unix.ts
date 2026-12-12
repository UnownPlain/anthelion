export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		project: 'dos2unix',
		regex: /\/dos2unix-(\d+(?:\.\d+)+)-win64(?:-nls)?\.zip(?:[?#]|$)/i,
	},
	urls: [
		'https://waterlander.net/dos2unix/files/dos2unix-{version}-win32-nls.zip',
		'https://waterlander.net/dos2unix/files/dos2unix-{version}-win64-nls.zip',
	],
});
