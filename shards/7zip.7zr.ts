export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ip7z',
		repo: '7zip',
	},
	urls: ['https://github.com/ip7z/7zip/releases/download/{version}/7zr.exe'],
});
