export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://blitz.gg/download/win'],
		regex: /Blitz-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://blitz-main.blitz.gg/Blitz-{version}.exe'],
});
