export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitea.com/api/v1/repos/gitea/cli/releases/latest',
		path: 'tag_name',
	},
	urls: [
		'https://dl.gitea.com/gitea-cli/{version}/gitea-cli-{version}-windows-amd64.exe',
		'https://dl.gitea.com/gitea-cli/{version}/gitea-cli-{version}-windows-arm64.exe',
	],
});
