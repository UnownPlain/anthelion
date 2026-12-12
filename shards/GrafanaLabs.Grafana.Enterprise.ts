export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://grafana.com/grafana/download?edition=enterprise&platform=windows',
		regex:
			/(?<url>https:\/\/dl\.grafana\.com\/grafana-enterprise\/release\/(?<version>\d+(?:\.\d+)+(?:\+security-\d+)?)\/grafana-enterprise_[^"' >]+?_windows_amd64\.msi)/i,
	},
	urls: ['{captures.url}'],
	version: '{version|+security-|.}',
});
