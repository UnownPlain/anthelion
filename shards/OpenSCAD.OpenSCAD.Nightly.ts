export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://files.openscad.org/snapshots/.snapshots.js',
		regex:
			/https:\/\/files\.openscad\.org\/snapshots\/OpenSCAD-(\d{4}\.\d{2}\.\d{2})-x86-64-Installer\.exe['"]/i,
	},
	urls: ['https://files.openscad.org/snapshots/OpenSCAD-{version}-x86-64-Installer.exe'],
});
