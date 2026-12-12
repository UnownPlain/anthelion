export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://updates.safing.io/stable.v3.json',
		path: 'Version',
	},
	urls: [
		'https://updates.safing.io/latest/windows_amd64/packages/Portmaster_{version}_x64-setup.exe',
	],
	releaseNotes: {
		source: 'github',
		owner: 'safing',
		repo: 'portmaster',
		tag: 'v{version}',
	},
});
