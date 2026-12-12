export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tailscale',
		repo: 'tailcat',
	},
	urls: [
		'https://github.com/tailscale/tailcat/releases/download/v{version}/tailcat_{version}_windows_amd64.zip',
		'https://github.com/tailscale/tailcat/releases/download/v{version}/tailcat_{version}_windows_arm64.zip',
	],
});
