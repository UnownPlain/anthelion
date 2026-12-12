export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.nasm.us/pub/nasm/releasebuilds/',
		regex: /href="(\d+(?:\.\d+)+)\/"/i,
	},
	urls: [
		'https://www.nasm.us/pub/nasm/releasebuilds/{version}/win32/nasm-{version}-installer-x86.exe',
		'https://www.nasm.us/pub/nasm/releasebuilds/{version}/win64/nasm-{version}-installer-x64.exe',
	],
});
