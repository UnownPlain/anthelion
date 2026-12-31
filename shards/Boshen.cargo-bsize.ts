export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Boshen',
		repo: 'cargo-bsize',
	},
	urls: [
		'https://github.com/Boshen/cargo-bsize/releases/download/v{version}/cargo-bsize-x86_64-pc-windows-msvc.zip',
		'https://github.com/Boshen/cargo-bsize/releases/download/v{version}/cargo-bsize-aarch64-pc-windows-msvc.zip',
	],
});
