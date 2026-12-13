export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'geteduroam',
		repo: 'windows-app',
	},
	urls: [
		'https://github.com/geteduroam/windows-app/releases/download/v{version}/geteduroam.exe',
		{
			url: 'https://github.com/geteduroam/windows-app/releases/download/v{version}/geteduroam_arm.exe',
			overrides: { Architecture: 'arm64' },
		},
	],
});
