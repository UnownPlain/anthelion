export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'syncthing',
		repo: 'syncthing',
	},
	urls: [
		'https://github.com/syncthing/syncthing/releases/download/v{version}/syncthing-windows-386-v{version}.zip',
		'https://github.com/syncthing/syncthing/releases/download/v{version}/syncthing-windows-amd64-v{version}.zip',
		'https://github.com/syncthing/syncthing/releases/download/v{version}/syncthing-windows-arm64-v{version}.zip',
	],
});
