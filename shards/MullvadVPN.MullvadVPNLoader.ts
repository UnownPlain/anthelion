export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mullvad',
		repo: 'mullvadvpn-app',
		method: 'api-list',
		tagRegex: /^desktop\/installer-downloader\//,
		perPage: 50,
	},
});
