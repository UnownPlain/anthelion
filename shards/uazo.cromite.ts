export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://github.com/uazo/cromite/releases/latest/download/updateurl.txt',
		regex: /version=([\d.]+).*?commit=(?<commit>[a-f0-9]+)/i,
	},
	urls: [
		{
			url: 'https://github.com/uazo/cromite/releases/download/v{version}-{captures.commit}/chrome-win.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});
