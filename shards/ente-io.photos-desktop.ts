export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/ente/photos-desktop/releases/latest/download/latest.yml',
	},
	urls: [
		{
			url: 'https://github.com/ente/photos-desktop/releases/download/v{version}/ente-{version}.exe',
			overrides: { Architecture: 'x86' },
		},
		'https://github.com/ente/photos-desktop/releases/download/v{version}/ente-{version}-x64.exe',
		'https://github.com/ente/photos-desktop/releases/download/v{version}/ente-{version}-arm64.exe',
	],
});
