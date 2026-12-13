export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.virtualbox.org/wiki/Downloads',
		regex: /href=.*?VirtualBox[._-]v?(\d+(?:\.\d+)*[a-z]?)[._-](?<build>\d+)[._-]Win\.exe/i,
	},
	urls: [
		{
			url: 'https://download.virtualbox.org/virtualbox/{version}/VirtualBox-{version}-{captures.build}-Win.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
