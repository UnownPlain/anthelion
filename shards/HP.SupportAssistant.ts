export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		accept: '*/*',
		url: 'https://hpsa-redirectors.hpcloud.hp.com/common/hpsaredirector.js',
		regex:
			/catch \(e\) \{ \}\s+return getProtocol\(\) \+ "ftp\.hp\.com\/pub\/softpaq\/(?<range>sp\d+-\d+)\/(?<softpaq>sp\d+)\.exe";\s*\/\/(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: ['https://ftp.hp.com/pub/softpaq/{captures.range}/{captures.softpaq}.exe'],
});
