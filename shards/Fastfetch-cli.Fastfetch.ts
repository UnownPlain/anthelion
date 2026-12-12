export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fastfetch-cli',
		repo: 'fastfetch',
	},
	urls: [
		'https://github.com/fastfetch-cli/fastfetch/releases/download/{version}/fastfetch-windows-amd64.zip',
		'https://github.com/fastfetch-cli/fastfetch/releases/download/{version}/fastfetch-windows-aarch64.zip',
	],
	releaseNotes: {
		source: 'markdown',
		sourceUrl:
			'https://raw.githubusercontent.com/fastfetch-cli/fastfetch/refs/heads/dev/CHANGELOG.md',
		releaseNotesUrl: 'https://github.com/fastfetch-cli/fastfetch/releases/tag/{version}',
		characterLimit: 5000,
	},
});
