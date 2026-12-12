export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'caddyserver',
		repo: 'caddy',
	},
	urls: [
		'https://github.com/caddyserver/caddy/releases/download/v{version}/caddy_{version}_windows_amd64.zip',
		'https://github.com/caddyserver/caddy/releases/download/v{version}/caddy_{version}_windows_arm64.zip',
	],
});
