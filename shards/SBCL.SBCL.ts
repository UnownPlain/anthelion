export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		project: 'sbcl',
		method: 'rss',
		file: 'sbcl-{version}-x86-64-windows-binary.msi',
	},
	urls: [
		'https://prdownloads.sourceforge.net/sbcl/sbcl-{version}-x86-64-windows-binary.msi',
		'https://prdownloads.sourceforge.net/sbcl/sbcl-{version}-arm64-windows-binary.msi',
	],
});
