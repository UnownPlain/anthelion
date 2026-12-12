export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://app.nperf.com/en/getWindowsApp'],
		regex: /windows\/nperf\/nPerf[._-]v?(\d+(?:\.\d+)+)(?:-x86_64)?\.exe(?:[?#]|$)/i,
	},
});
