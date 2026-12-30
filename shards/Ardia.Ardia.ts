export default defineShard({
	strategy: 'github-release',
	github: { owner: 'ardia-browser', repo: 'ardia' },
	urls: [
		'https://github.com/ardia-browser/ardia/releases/download/v{version}/Ardia-{version}-windows-x64-setup.exe',
		'https://github.com/ardia-browser/ardia/releases/download/v{version}/Ardia-{version}-windows-arm64-setup.exe',
	],
});
