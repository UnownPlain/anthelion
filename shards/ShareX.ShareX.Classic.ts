export default defineShard({
	strategy: 'github-release',
	github: { owner: 'ShareX', repo: 'ShareX-Classic' },
	urls: [
		'https://github.com/ShareX/ShareX-Classic/releases/download/v{version}/ShareX-{version}-setup-x64.exe',
		'https://github.com/ShareX/ShareX-Classic/releases/download/v{version}/ShareX-{version}-portable-x64.zip',
		'https://github.com/ShareX/ShareX-Classic/releases/download/v{version}/ShareX-{version}-setup-arm64.exe',
		'https://github.com/ShareX/ShareX-Classic/releases/download/v{version}/ShareX-{version}-portable-arm64.zip',
	],
});
