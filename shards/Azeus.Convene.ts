export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.azeusconvene.com/s/installconvenewindows64bit'],
		regex: /convene_setup\.(\d+(?:\.\d+)+)-64bit\.exe/i,
	},
	urls: [
		'https://www.azeusconvene.com/installers/winos/standard/convene_setup.{version}-64bit.exe',
	],
	ignoreOtherPrs: true,
});
