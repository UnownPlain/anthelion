export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RamonUnch',
		repo: 'AltSnap',
	},
	urls: [
		'https://github.com/RamonUnch/AltSnap/releases/download/{version}/AltSnap{version}-inst.exe',
		'https://github.com/RamonUnch/AltSnap/releases/download/{version}/AltSnap{version}-x64-inst.exe',
	],
});
