export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://artifacts.bitwarden.com/desktop/latest.yml',
	},
	urls: [
		'https://github.com/bitwarden/clients/releases/download/desktop-v{version}/bit-Bitwarden-Installer-{version}.exe',
		'https://github.com/bitwarden/clients/releases/download/desktop-v{version}/bit-Bitwarden-Portable-{version}.exe',
		'https://github.com/bitwarden/clients/releases/download/desktop-v{version}/bit-Bitwarden-{version}-x64.appx',
		'https://github.com/bitwarden/clients/releases/download/desktop-v{version}/bit-Bitwarden-{version}-arm64.appx',
	],
});
