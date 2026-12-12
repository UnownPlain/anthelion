export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'uutils',
		repo: 'coreutils',
	},
	urls: [
		'https://github.com/uutils/coreutils/releases/download/{version}/coreutils-{version}-i686-pc-windows-msvc.zip',
		'https://github.com/uutils/coreutils/releases/download/{version}/coreutils-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/uutils/coreutils/releases/download/{version}/coreutils-{version}-aarch64-pc-windows-msvc.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
