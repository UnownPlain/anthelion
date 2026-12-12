export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'helm',
		repo: 'helm',
	},
	urls: [
		'https://get.helm.sh/helm-v{version}-windows-amd64.zip',
		'https://get.helm.sh/helm-v{version}-windows-arm64.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
