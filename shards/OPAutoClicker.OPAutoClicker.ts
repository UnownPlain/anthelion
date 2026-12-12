export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		project: 'orphamielautoclicker',
		regex: /\/Windows\/OPAutoClicker-(\d+(?:\.\d+)+)\.exe(?:[?#]|$)/i,
	},
	urls: [
		'https://downloads.sourceforge.net/project/orphamielautoclicker/Windows/OPAutoClicker-{version}.exe',
	],
});
