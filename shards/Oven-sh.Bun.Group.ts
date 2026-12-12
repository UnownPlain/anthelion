function bun(variant: 'standard' | 'profile' | 'baseline' | 'baseline-profile') {
	const architectures = variant.startsWith('baseline') ? ['x64'] : ['x64', 'aarch64'];
	const suffix = variant === 'standard' ? '' : `-${variant}`;
	return defineShard({
		strategy: 'github-release',
		github: { owner: 'oven-sh', repo: 'bun' },
		urls: architectures.map(
			(arch) =>
				`https://github.com/oven-sh/bun/releases/download/bun-v{version}/bun-windows-${arch}${suffix}.zip`,
		),
		versionRemove: 'bun-v',
		releaseNotes: { releaseNotesUrl: 'https://bun.com/blog/bun-v{version}' },
	});
}

export default {
	'Oven-sh.Bun': bun('standard'),
	'Oven-sh.Bun.Profile': bun('profile'),
	'Oven-sh.Bun.Baseline': bun('baseline'),
	'Oven-sh.Bun.BaselineProfile': bun('baseline-profile'),
};
