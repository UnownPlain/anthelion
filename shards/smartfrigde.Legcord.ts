export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/Legcord/Legcord/releases/latest/download/latest.yml',
	},
	urls: [
		'https://github.com/Legcord/Legcord/releases/download/v{version}/Legcord-{version}-win-x64.exe',
		'https://github.com/Legcord/Legcord/releases/download/v{version}/Legcord-{version}-win-arm64.exe',
	],
	releaseNotes: {
		source: 'github',
		owner: 'Legcord',
		repo: 'Legcord',
		tag: 'v{version}',
		cleanup: true,
	},
});
