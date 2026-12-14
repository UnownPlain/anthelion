export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'azahar-emu',
		repo: 'azahar',
	},
	urls: [
		'https://github.com/azahar-emu/azahar/releases/download/{version}/azahar-windows-msys2-{version}-installer.exe',
		{
			url: 'https://github.com/azahar-emu/azahar/releases/download/{version}/azahar-windows-msys2-{version}.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});
