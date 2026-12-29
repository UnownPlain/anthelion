const windowsMsi = (product: 'star' | 'rakudo') => async () => {
	const releases = await Anthelion.ky(`https://rakudo.org/dl/${product}/`).json<
		Array<{
			platform: string;
			format: string;
			ver: string;
			build_rev: number;
			url: string;
		}>
	>();
	const [data] = releases
		.filter((r) => r.platform === 'win' && r.format === 'msi')
		.sort((a, b) => Anthelion.compareVersions(b.ver, a.ver) || b.build_rev - a.build_rev);
	if (!data) {
		throw new Error('No Windows MSI');
	}
	return { version: data.ver, data };
};

export default {
	'Rakudo.Rakudo': defineShard({
		strategy: windowsMsi('rakudo'),
		// https://github.com/rakudo/rakudo/blob/main/tools/build/binary-release/build-windows.ps1
		version: ({ version, data }) => {
			const [year, ...parts] = version.split('.');
			return [year?.slice(2), ...parts.map(Number), data.build_rev].join('.');
		},
		urls: ['url'],
	}),
	'Rakudo.Rakudo.Star': defineShard({
		strategy: windowsMsi('star'),
		// https://github.com/rakudo/star/blob/master/tools/build/binary-release/Windows/build-with-choco.ps1
		version: ({ version }) =>
			version
				.split('.')
				.map((part) => Number.parseInt(Number.parseInt(part, 10) > 255 ? part.slice(1) : part, 10))
				.join('.'),
		urls: ['url'],
	}),
};
