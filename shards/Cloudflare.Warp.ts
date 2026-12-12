const url = 'https://downloads.cloudflareclient.com/v1/update/json/windows/ga';

export default defineShard({
	strategy: 'json',
	json: { url, path: 'items.0.version' },
	version: ({ version }) => version.slice(2),
	urls: ['items.0.packageURL'],
	releaseNotes: ({ data }) => ({
		source: 'json',
		nestedSource: 'markdown',
		sourceUrl: url,
		path: 'items.0.releaseNotes',
		releaseNotesUrl: `https://developers.cloudflare.com/cloudflare-one/changelog/warp/#${Anthelion.getPath(data, 'items.0.releaseDate').split('T')[0]}`,
	}),
});
