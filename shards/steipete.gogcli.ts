export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openclaw',
		repo: 'gogcli',
	},
	urls: [
		'https://github.com/openclaw/gogcli/releases/download/v{version}/gogcli_{version}_windows_amd64.zip',
		'https://github.com/openclaw/gogcli/releases/download/v{version}/gogcli_{version}_windows_arm64.zip',
	],
});
