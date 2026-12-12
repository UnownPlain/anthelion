export default defineShard({
	strategy: async () => {
		const { downloads } = await Anthelion.ky
			.get('https://developer.nvidia.com/tools-downloads.json')
			.json<{
				downloads: Array<{
					title: string;
					version: string;
					files: Array<{ url: string }>;
				}>;
			}>();
		const latest = downloads.find((download) => download.title === 'Nsight Compute');
		if (!latest) {
			throw new Error('Missing Nsight Compute release');
		}
		const installer = latest.files.find((file) =>
			/^https:\/\/developer\.nvidia\.com\/downloads\/assets\/tools\/secure\/nsight-compute\/[^/]+\/nsight_compute-windows-x86_64-\d+(?:\.\d+)+\.msi$/i.test(
				file.url,
			),
		);

		if (!installer) {
			throw new Error('No Windows installer');
		}
		return { version: latest.version, data: installer };
	},
	urls: ['url'],
});
