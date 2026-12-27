export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'surrealdb',
		repo: 'surrealist',
	},
	urls: [
		'https://github.com/surrealdb/surrealist/releases/download/surrealist-v{version}/Surrealist_{version}_x64-setup.exe',
	],
	versionRemove: 'surrealist-v',
});
