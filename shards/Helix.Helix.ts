export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'helix-editor',
		repo: 'helix',
	},
	urls: [
		'https://github.com/helix-editor/helix/releases/download/{version}/helix-{version}-x86_64-windows.zip',
	],
});
