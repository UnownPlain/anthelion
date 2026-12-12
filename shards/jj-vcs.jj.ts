export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jj-vcs',
		repo: 'jj',
	},
	urls: [
		'https://github.com/jj-vcs/jj/releases/download/v{version}/jj-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/jj-vcs/jj/releases/download/v{version}/jj-v{version}-aarch64-pc-windows-msvc.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
