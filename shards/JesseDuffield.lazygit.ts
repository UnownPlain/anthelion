export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jesseduffield',
		repo: 'lazygit',
	},
	urls: [
		'https://github.com/jesseduffield/lazygit/releases/download/v{version}/lazygit_{version}_Windows_32-bit.zip',
		'https://github.com/jesseduffield/lazygit/releases/download/v{version}/lazygit_{version}_Windows_x86_64.zip',
		'https://github.com/jesseduffield/lazygit/releases/download/v{version}/lazygit_{version}_Windows_arm64.zip',
	],
});
