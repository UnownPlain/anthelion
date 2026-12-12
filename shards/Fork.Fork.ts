export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://fork.dev/update/win/releases.win.json',
		path: 'Assets.0.Version',
	},
	urls: ['https://cdn.fork.dev/win/Fork-{version}.exe'],
	releaseNotes: {
		source: 'json',
		sourceUrl: 'https://fork.dev/update/win/releases.win.json',
		path: 'Assets.0.NotesMarkdown',
		nestedSource: 'markdown',
		releaseNotesUrl: 'https://fork.dev/releasenoteswin',
		cleanup: false,
	},
});
