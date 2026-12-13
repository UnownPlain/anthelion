export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.nvidia.com/en-us/geforce/technologies/frameview/',
		regex: /href='[^"]*FrameView[._-]v?(\d+(?:\.\d+)+)[^"]*\.exe'/i,
	},
	urls: [
		{
			url: 'https://images.nvidia.com/content/geforce/technologies/frameview/FrameView_{version}/FrameViewSetup.exe',
			overrides: { Architecture: 'x64' },
		},
	],
	releaseNotes: {
		source: 'browser-rendering',
		sourceUrl: 'https://www.nvidia.com/en-us/geforce/technologies/frameview/release-notes/',
	},
});
