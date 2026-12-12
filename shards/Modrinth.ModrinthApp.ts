export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://launcher-files.modrinth.com/updates.json',
	},
	urls: [
		'https://launcher-files.modrinth.com/versions/{version}/windows/Modrinth%20App_{version}_x64-setup.exe',
	],
	releaseNotes: {
		source: 'github',
		owner: 'modrinth',
		repo: 'code',
		tag: 'v{version}',
	},
});
