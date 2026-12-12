export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yannh',
		repo: 'kubeconform',
	},
	urls: [
		'https://github.com/yannh/kubeconform/releases/download/v{version}/kubeconform-windows-amd64.zip',
		'https://github.com/yannh/kubeconform/releases/download/v{version}/kubeconform-windows-arm64.zip',
	],
});
