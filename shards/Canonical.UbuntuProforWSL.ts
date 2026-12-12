export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'canonical',
		repo: 'ubuntu-pro-for-wsl',
	},
	urls: [
		'https://github.com/canonical/ubuntu-pro-for-wsl/releases/download/{version}/UbuntuProForWSL.msixbundle',
	],
});
