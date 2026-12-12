export default defineShard({
	strategy: 'github-release',
	github: { owner: 'Azure', repo: 'azure-powershell', method: 'api-latest', assetRegex: /x64/i },
	version: ({ github }) =>
		Anthelion.match(github.urls()[0], /Az-Cmdlets-(\d+(?:\.\d+)+)-(?:x64|x86)\.msi/i).groups[0],
	releaseNotes: { source: 'github', cleanup: true },
});
