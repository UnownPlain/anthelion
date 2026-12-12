export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://pkgs.fluxer.com/desktop/stable/win32/x64/latest.json',
		path: 'version',
	},
	urls: [
		'https://pkgs.fluxer.com/desktop/stable/win32/x64/{version}/setup',
		'https://pkgs.fluxer.com/desktop/stable/win32/arm64/{version}/setup',
	],
});
