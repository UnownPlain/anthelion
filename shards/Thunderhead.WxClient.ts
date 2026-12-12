export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thunderheadtech.com/WxClient/index.html',
		regex:
			/Version\s+(?<version>\d+(?:\.\d+)+)(?:<\/b>)?<\/h2>[\s\S]+?href=["'](?<installer>WxCln\d+\.exe)["']/i,
	},
	urls: ['https://www.thunderheadtech.com/WxClient/{captures.installer}'],
});
