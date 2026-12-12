export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://downloads.zohocdn.com/arattai-desktop/artifacts.json',
		path: 'windows.64bit',
	},
	version: ({ version }) =>
		Anthelion.match(version, /Arattai[._-]v?(\d+(?:\.\d+)+)(?:[._-]x\d+)?\.exe/i).groups[0],
	urls: ['windows.32bit', 'windows.64bit'],
});
