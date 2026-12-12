export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'astral-sh',
		repo: 'ty',
	},
	urls: [
		'https://github.com/astral-sh/ty/releases/download/{version}/ty-i686-pc-windows-msvc.zip',
		'https://github.com/astral-sh/ty/releases/download/{version}/ty-x86_64-pc-windows-msvc.zip',
		'https://github.com/astral-sh/ty/releases/download/{version}/ty-aarch64-pc-windows-msvc.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
