export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.bzflag.org/bzflag/windows/',
		regex: /href=["']?v?(\d+(?:\.\d+)+)\/?["' >]/i,
	},
	urls: ['https://download.bzflag.org/bzflag/windows/{version}/bzflag-{version}.exe'],
});
