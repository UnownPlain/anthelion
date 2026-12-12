export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/nab138/iloader/releases/latest/download/latest.json',
		platforms: ['windows-x86_64-msi', 'windows-x86_64-nsis'],
	},
});
