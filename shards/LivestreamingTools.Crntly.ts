export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://canvas.livestreaming.tools/updates/latest.json',
	},
	urls: ['https://canvas.livestreaming.tools/updates/Crntly_{version}_x64-setup.exe'],
	ignoreOtherPrs: true,
});
