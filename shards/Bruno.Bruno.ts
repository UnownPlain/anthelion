export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/usebruno/bruno/releases/latest/download/latest.yml',
	},
	urls: [
		'https://github.com/usebruno/bruno/releases/download/v{version}/bruno_{version}_x64_win.zip',
		'https://github.com/usebruno/bruno/releases/download/v{version}/bruno_{version}_arm64_win.zip',
		'https://github.com/usebruno/bruno/releases/download/v{version}/bruno_{version}_x64_win.exe',
		'https://github.com/usebruno/bruno/releases/download/v{version}/bruno_{version}_arm64_win.exe',
		'https://github.com/usebruno/bruno/releases/download/v{version}/bruno_{version}_x64_win.msi',
		'https://github.com/usebruno/bruno/releases/download/v{version}/bruno_{version}_arm64_win.msi',
	],
	ignoreOtherPrs: true,
});
