export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jqlang',
		repo: 'jq',
	},
	urls: [
		'https://github.com/jqlang/jq/releases/download/jq-{version}/jq-windows-amd64.exe',
		'https://github.com/jqlang/jq/releases/download/jq-{version}/jq-windows-i386.exe',
	],
	versionRemove: 'jq-',
});
