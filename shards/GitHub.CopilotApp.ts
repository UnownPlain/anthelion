export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/github/app/releases/latest/download/latest.json',
	},
	urls: [
		'https://github.com/github/app/releases/download/v{version}/GitHub-Copilot-windows-x64-setup.exe',
		'https://github.com/github/app/releases/download/v{version}/GitHub-Copilot-windows-arm64-setup.exe',
		'https://github.com/github/app/releases/download/v{version}/GitHub-Copilot-windows-x64.msi',
		'https://github.com/github/app/releases/download/v{version}/GitHub-Copilot-windows-arm64.msi',
	],
});
