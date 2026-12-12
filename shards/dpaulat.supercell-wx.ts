export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dpaulat',
		repo: 'supercell-wx',
	},
	urls: [
		'https://github.com/dpaulat/supercell-wx/releases/download/v{version}-release/supercell-wx-v{version}-windows-x64.msi',
		'https://github.com/dpaulat/supercell-wx/releases/download/v{version}-release/supercell-wx-v{version}-windows-x64.zip',
	],
	versionRemove: '-release',
});
