export default defineShard({
	strategy: 'github-release',
	github: { owner: 'storytold', repo: 'figcraft' },
	urls: [
		'https://github.com/storytold/figcraft/releases/download/v{version}/figcraft-{version}-windows-x64.msi',
		'https://github.com/storytold/figcraft/releases/download/v{version}/figcraft-{version}-windows-x64-portable.zip',
		'https://github.com/storytold/figcraft/releases/download/v{version}/figcraft-{version}-windows-arm64.msi',
		'https://github.com/storytold/figcraft/releases/download/v{version}/figcraft-{version}-windows-arm64-portable.zip',
	],
});
