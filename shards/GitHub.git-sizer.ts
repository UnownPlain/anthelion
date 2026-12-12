export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'github',
		repo: 'git-sizer',
	},
	urls: [
		'https://github.com/github/git-sizer/releases/download/v{version}/git-sizer-{version}-windows-amd64.zip',
		'https://github.com/github/git-sizer/releases/download/v{version}/git-sizer-{version}-windows-386.zip',
	],
});
