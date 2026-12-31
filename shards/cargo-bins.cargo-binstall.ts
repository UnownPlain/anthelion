export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cargo-bins',
		repo: 'cargo-binstall',
	},
	urls: [
		'https://github.com/cargo-bins/cargo-binstall/releases/download/v{version}/cargo-binstall-x86_64-pc-windows-msvc.zip',
		'https://github.com/cargo-bins/cargo-binstall/releases/download/v{version}/cargo-binstall-aarch64-pc-windows-msvc.zip',
	],
});
