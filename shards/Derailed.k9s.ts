export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'derailed',
		repo: 'k9s',
	},
	urls: [
		'https://github.com/derailed/k9s/releases/download/v{version}/k9s_Windows_amd64.zip',
		'https://github.com/derailed/k9s/releases/download/v{version}/k9s_Windows_arm64.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
