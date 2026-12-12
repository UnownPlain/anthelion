export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ziglang.org/download/index.json',
		regex: /"(\d+(?:\.\d+)+)"\s*:\s*\{/i,
	},
	urls: [
		'https://ziglang.org/download/{version}/zig-x86-windows-{version}.zip',
		'https://ziglang.org/download/{version}/zig-x86_64-windows-{version}.zip',
		'https://ziglang.org/download/{version}/zig-aarch64-windows-{version}.zip',
	],
});
