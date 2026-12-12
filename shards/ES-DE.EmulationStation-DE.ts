export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://git.es-de.org/api/v1/repos/application/es-de-frontend/releases/latest',
		path: 'tag_name',
	},
	urls: ['https://packages.es-de.org/release/{version}/ES-DE_{version}-x64.exe'],
	releaseNotes: {
		source: 'json',
		sourceUrl:
			'https://git.es-de.org/api/v1/repos/application/es-de-frontend/releases/tags/{data.tag_name}',
		path: 'body',
		nestedSource: 'markdown',
		releaseNotesUrl: '{data.html_url}',
		cleanup: false,
	},
});
