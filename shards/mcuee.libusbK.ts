export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mcuee',
		repo: 'libusbk',
	},
	urls: [
		{
			url: 'https://github.com/mcuee/libusbk/releases/download/V{version}/libusbK-{version}-setup.exe',
			overrides: { Architecture: 'x86' },
		},
	],
	versionRemove: 'V',
});
