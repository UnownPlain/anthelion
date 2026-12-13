export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://nginx.org/en/download.html',
		regex:
			/<a href="\/en\/CHANGES">CHANGES<\/a><\/td><td width="20%"><a href="\/download\/nginx-(\d+(?:\.\d+)+)\.tar\.gz">nginx-\1<\/a>[\s\S]*?<a href="\/download\/nginx-\1\.zip">nginx\/Windows-\1<\/a>/i,
	},
	urls: [
		{
			url: 'https://nginx.org/download/nginx-{version}.zip',
			overrides: { Architecture: 'x64' },
		},
	],
	releaseNotes: {
		source: 'plain-text',
		sourceUrl: 'https://nginx.org/en/CHANGES',
		characterLimit: 5000,
	},
});
