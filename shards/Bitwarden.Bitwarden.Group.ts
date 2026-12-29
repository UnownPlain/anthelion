function desktop(edition: 'bit' | 'oss') {
	const base = `https://github.com/bitwarden/clients/releases/download/desktop-v{version}/${edition}-Bitwarden`;
	return defineShard({
		strategy: 'electron-builder',
		electronBuilder: {
			url: 'https://artifacts.bitwarden.com/desktop/latest.yml',
		},
		urls: [
			`${base}-Installer-{version}.exe`,
			`${base}-Portable-{version}.exe`,
			`${base}-{version}-x64.appx`,
			`${base}-{version}-arm64.appx`,
		],
	});
}

export default {
	'Bitwarden.Bitwarden': desktop('bit'),
	'Bitwarden.Bitwarden.OSS': desktop('oss'),
};
