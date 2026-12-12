export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://updates.bestnotes.com/latest.yml',
	},
	urls: ['https://updates.bestnotes.com/{version}/BestNotes-{version}-Installer.exe'],
});
