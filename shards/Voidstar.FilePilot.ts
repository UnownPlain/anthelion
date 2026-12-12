export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://filepilot.tech/download/latest'],
		regex: /\/(?<date>\d{4}-\d{2}-\d{2})-v(?<version>\d+(?:\.\d+)+)\/FPilot\.exe/i,
	},
	releaseNotes: {
		source: 'html',
		sourceUrl: 'https://filepilot.tech/starlog/{captures.date}-v{version}',
		regex: /<div class="starlog-right">([\s\S]*?)<div class="starlog-navigation">/i,
		cleanup: false,
	},
});
