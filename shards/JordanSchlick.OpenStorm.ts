export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JordanSchlick',
		repo: 'OpenStorm',
	},
	urls: [
		{
			url: 'https://github.com/JordanSchlick/OpenStorm/releases/download/{version}/OpenStorm-{version}-Windows.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});
