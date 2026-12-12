export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://aus1.torproject.org/torbrowser/update_3/release/download-windows-x86_64.json',
		path: 'version',
	},
	urls: [
		'https://archive.torproject.org/tor-package-archive/torbrowser/{version}/tor-browser-windows-i686-portable-{version}.exe',
		'https://archive.torproject.org/tor-package-archive/torbrowser/{version}/tor-browser-windows-x86_64-portable-{version}.exe',
	],
	releaseNotes: {
		source: 'html',
		sourceUrl: 'https://blog.torproject.org/new-release-tor-browser-{version|.|}',
	},
});
