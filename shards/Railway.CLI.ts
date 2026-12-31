export default defineShard({
	strategy: 'github-release',
	github: { owner: 'railwayapp', repo: 'cli' },
	urls: [
		'https://github.com/railwayapp/cli/releases/download/v{version}/railway-v{version}-i686-pc-windows-msvc.zip',
		'https://github.com/railwayapp/cli/releases/download/v{version}/railway-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/railwayapp/cli/releases/download/v{version}/railway-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
