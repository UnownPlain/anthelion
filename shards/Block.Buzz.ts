export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/block/buzz/releases/latest/download/updater-manifest.json',
	},
});
