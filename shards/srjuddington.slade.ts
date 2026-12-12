export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sirjuddington',
		repo: 'SLADE',
	},
	urls: [
		'https://github.com/sirjuddington/SLADE/releases/download/{version}/SLADE_{version}_win_x64_setup.exe',
	],
});
