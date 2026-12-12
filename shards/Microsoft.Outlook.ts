export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://go.microsoft.com/fwlink/?linkid=2195164'],
		regex:
			/\/nativehost\/5mttl\/installer\/v2\/(\d+(?:\.\d+)+)\/Microsoft\.OutlookForWindows_x64\.msix$/i,
	},
	urls: [
		'https://res.cdn.office.net/nativehost/5mttl/installer/v2/{version}/Microsoft.OutlookForWindows_x86.msix',
		'https://res.cdn.office.net/nativehost/5mttl/installer/v2/{version}/Microsoft.OutlookForWindows_x64.msix',
		'https://res.cdn.office.net/nativehost/5mttl/installer/v2/{version}/Microsoft.OutlookForWindows_arm64.msix',
	],
});
