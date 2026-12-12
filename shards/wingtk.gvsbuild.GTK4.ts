export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wingtk',
		repo: 'gvsbuild',
	},
	urls: [
		'https://github.com/wingtk/gvsbuild/releases/download/{version}/GTK4_Gvsbuild_{version}_x64.zip',
	],
});
