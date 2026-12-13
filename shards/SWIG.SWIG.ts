export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		project: 'swig',
		regex: /\/swigwin-(\d+(?:\.\d+)+)\.zip(?:[?#]|$)/i,
	},
	urls: [
		{
			url: 'https://prdownloads.sourceforge.net/swig/swigwin-{version}.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});
