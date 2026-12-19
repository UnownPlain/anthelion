export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nitrokey',
		repo: 'nitrokey-app2',
	},
	urls: [
		'https://github.com/Nitrokey/nitrokey-app2/releases/download/v{version}/nitrokey-app2-v{version}-x64-windows-installer.msi',
	],
});
