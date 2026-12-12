function rust(target: 'gnu' | 'gnullvm' | 'msvc') {
	const architectures = target === 'gnu' ? ['x86_64'] : ['x86_64', 'aarch64'];
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://static.rust-lang.org/dist/channel-rust-stable.toml',
			regex: /\[pkg\.rust\]\s+version\s*=\s*"(\d+(?:\.\d+)+)/i,
		},
		urls: architectures.map(
			(arch) => `https://static.rust-lang.org/dist/rust-{version}-${arch}-pc-windows-${target}.msi`,
		),
		releaseNotes: { source: 'github', owner: 'rust-lang', repo: 'rust', tag: '{version}' },
	});
}

export default {
	'Rustlang.Rust.GNU': rust('gnu'),
	'Rustlang.Rust.GNU.LLVM': rust('gnullvm'),
	'Rustlang.Rust.MSVC': rust('msvc'),
};
