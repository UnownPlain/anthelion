export default defineShard({
	strategy: async () => {
		const metadata = await Anthelion.ky(
			`https://download.foldingathome.org/releases/public/fah-client/meta.json`,
		).json<
			Array<{
				project: string;
				worker: string;
				mode: string;
				package: string;
				version: Array<string>;
			}>
		>();
		const release = metadata.find(
			(item) =>
				item.project === 'fah-client' &&
				item.worker === 'windows-10-64bit' &&
				item.mode === 'release' &&
				item.package.endsWith('_AMD64.exe'),
		);

		if (!release) {
			throw new Error('No Windows release');
		}
		return { version: release.version.join('.'), data: release };
	},
	urls: ['https://download.foldingathome.org/releases/public/fah-client/{data.package}'],
});
