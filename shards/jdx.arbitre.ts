export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jdx',
		repo: 'arbitre',
	},
	urls: [
		'https://github.com/jdx/arbitre/releases/download/v{version}/arbitre_{version}_windows_386.zip',
		'https://github.com/jdx/arbitre/releases/download/v{version}/arbitre_{version}_windows_amd64.zip',
		'https://github.com/jdx/arbitre/releases/download/v{version}/arbitre_{version}_windows_arm64.zip',
	],
});
