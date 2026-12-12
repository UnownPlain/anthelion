export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fornwall',
		repo: 'rust-script',
	},
	urls: [
		'https://github.com/fornwall/rust-script/releases/download/{version}/rust-script-x86_64-pc-windows-msvc.zip',
	],
});
