export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.gethomebank.org/en/downloads.php',
		regex: /href="[^"]*HomeBank[._-](\d+(?:\.\d+)+)[._-]setup\.exe"/i,
	},
	urls: ['https://www.gethomebank.org/public/binaries/HomeBank-{version}-setup.exe'],
});
