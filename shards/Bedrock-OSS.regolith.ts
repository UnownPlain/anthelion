export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bedrock-OSS',
		repo: 'regolith',
	},
	urls: [
		'https://github.com/Bedrock-OSS/regolith/releases/download/{version}/regolith-{version}.msi',
	],
});
