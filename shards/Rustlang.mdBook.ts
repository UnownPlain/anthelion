export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rust-lang',
		repo: 'mdBook',
	},
	urls: [
		'https://github.com/rust-lang/mdBook/releases/download/v{version}/mdbook-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
