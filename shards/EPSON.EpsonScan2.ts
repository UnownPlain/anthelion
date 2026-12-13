export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.epson.eu/en_EU/support/sc/epson-workforce-ds-530/s/s1493?selected-os=Windows+11&selected-lang=en',
		regex:
			/EPSON Scan 2 \(v(?<version>\d+(?:\.\d+)+)\)(?:(?!support-resource__title)[\s\S])*?href=["']https:\/\/download\.epson-europe\.com\/pub\/(?:download\.epson-europe\.com\/pub\/)?(?<installer>download\/\d+\/epson\d+eu\.exe)["']/i,
	},
	urls: [
		{
			url: 'https://download.epson-europe.com/pub/{captures.installer}',
			overrides: { Architecture: 'x86' },
		},
	],
});
