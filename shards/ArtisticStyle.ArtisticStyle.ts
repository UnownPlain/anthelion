export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		project: 'astyle',
		regex: /\/astyle-(\d+(?:\.\d+)+)(?:-x64)?\.zip(?:[?#]|$)/i,
	},
	urls: [
		'https://prdownloads.sourceforge.net/astyle/astyle-{version}.zip',
		'https://prdownloads.sourceforge.net/astyle/astyle-{version}-x64.zip',
	],
});
