export default defineShard({
	strategy: 'github-release',
	github: { owner: 'cumulusmx', repo: 'CumulusMX', method: 'api-list' },
	version: ({ github }) =>
		Anthelion.match(
			github.title,
			/(?:Version\s+)?(\d+(?:\.\d+)+)(?=\s*(?:-\s*(?:Build\s+\d+|b\d+)|$))/i,
		).groups[0],
});
