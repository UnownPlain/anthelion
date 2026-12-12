export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thunderheadtech.com/WxVoice/Download.html',
		regex:
			/Version\s+(?<version>\d+(?:\.\d+)+)(?:<\/b>)?<\/h2>[\s\S]+?href=["'](?<installer>WxVoice\d+\.exe)["']/i,
	},
	urls: ['https://www.thunderheadtech.com/WxVoice/{captures.installer}'],
});
