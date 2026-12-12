export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tamasfe',
		repo: 'taplo',
	},
	urls: [
		'https://github.com/tamasfe/taplo/releases/download/{version}/taplo-windows-x86.zip',
		'https://github.com/tamasfe/taplo/releases/download/{version}/taplo-windows-x86_64.zip',
		'https://github.com/tamasfe/taplo/releases/download/{version}/taplo-windows-aarch64.zip',
	],
});
