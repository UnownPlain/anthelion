export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'miurahr',
		repo: 'aqtinstall',
	},
	urls: [
		'https://github.com/miurahr/aqtinstall/releases/download/v{version}/aqt_x86.exe',
		'https://github.com/miurahr/aqtinstall/releases/download/v{version}/aqt_x64.exe',
	],
});
