export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yggdrasil-network',
		repo: 'yggdrasil-go',
	},
	urls: [
		'https://github.com/yggdrasil-network/yggdrasil-go/releases/download/v{version}/yggdrasil-{version}-x86.msi',
		'https://github.com/yggdrasil-network/yggdrasil-go/releases/download/v{version}/yggdrasil-{version}-x64.msi',
		'https://github.com/yggdrasil-network/yggdrasil-go/releases/download/v{version}/yggdrasil-{version}-arm64.msi',
	],
});
