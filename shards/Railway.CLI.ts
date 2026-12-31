export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://registry.npmjs.org/@railway%2fcli/latest',
		path: 'version',
	},
	urls: [
		'https://github.com/railwayapp/cli/releases/download/v{version}/railway-v{version}-i686-pc-windows-msvc.zip',
		'https://github.com/railwayapp/cli/releases/download/v{version}/railway-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/railwayapp/cli/releases/download/v{version}/railway-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
