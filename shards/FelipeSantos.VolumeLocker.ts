export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'felipecrs',
		repo: 'volume-locker',
	},
	urls: [
		'https://github.com/felipecrs/volume-locker/releases/download/v{version}/VolumeLocker.exe',
	],
});
