export default defineShard({
	strategy: 'static',
	state: {
		source: 'response-header',
		url: 'https://dsadata.intel.com/installer',
		header: 'x-dsa-hash',
	},
	version: {
		source: 'display',
	},
	urls: ['https://dsadata.intel.com/installer'],
});
