export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://main-kp-site-gateway-http.prodv2.pac.xvservice.net/api/v2/installers',
		path: 'installers.win_qt.version',
	},
	version: ({ version }) => version.replace(/\.(\d+)_release$/, '+$1'),
	urls: ['installers.win_qt.locations.default', 'installers.win_qt_arm64.locations.default'],
});
