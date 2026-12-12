export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://benchmarks.ul.com/downloads/systeminfo/latest'],
		regex: /Futuremark_SystemInfo_(?<major>\d+)_(?<minor>\d+)_(?<build>\d+)\.msi/i,
	},
	version: '{captures.major}.{captures.minor}.{captures.build}.0',
});
