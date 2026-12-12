export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://assets.dataflare.app/release/windows/x86_64/latest.json',
	},
	urls: [
		'https://assets.dataflare.app/release/windows/x86_64/Dataflare-Setup-{version}.exe',
		'https://assets.dataflare.app/release/windows/aarch64/Dataflare-Setup-{version}.exe',
	],
});
