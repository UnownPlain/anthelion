export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sivchari',
		repo: 'kumo',
	},
	urls: [
		'https://github.com/sivchari/kumo/releases/download/v{version}/kumo_{version}_windows_amd64.zip',
		'https://github.com/sivchari/kumo/releases/download/v{version}/kumo_{version}_windows_arm64.zip',
	],
});
