export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Timthreetwelve',
		repo: 'GetMyIP',
	},
	urls: [
		'https://github.com/Timthreetwelve/GetMyIP/releases/download/v{version}/GetMyIP_{version}_SC_x64_Setup.exe',
		'https://github.com/Timthreetwelve/GetMyIP/releases/download/v{version}/GetMyIP_{version}_SC_x64_Portable.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
