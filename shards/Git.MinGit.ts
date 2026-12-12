export default defineShard({
	strategy: 'github-release',
	github: { owner: 'git-for-windows', repo: 'git' },
	version: ({ github }) => {
		const {
			groups: [base, build],
		} = Anthelion.match(github.tag, /^(\d+(?:\.\d+)+)\.windows\.(\d+)$/i);
		return build === '1' ? base : `${base}.${build}`;
	},
	urls: ['32-bit', '64-bit', 'arm64'].map(
		(arch) =>
			`https://github.com/git-for-windows/git/releases/download/{github.rawTag}/MinGit-{packageVersion}-${arch}.zip`,
	),
	releaseNotes: { source: 'github', cleanup: true },
});
