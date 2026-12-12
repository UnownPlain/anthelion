export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.waterfox.com/download',
		regex: /href="[^"]*?waterfox[%20\s._-]+setup[%20\s._-]+v?(\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: [
		'https://cdn.waterfox.com/waterfox/releases/{version}/WINNT_x86_64/Waterfox%20Setup%20{version}.exe',
		'https://cdn.waterfox.com/waterfox/releases/{version}/WINNT_aarch64/Waterfox%20Setup%20{version}.exe',
	],
});
