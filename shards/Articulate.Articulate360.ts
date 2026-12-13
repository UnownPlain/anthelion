type Product = { product_family: string; version: string; package: { url: string } };

export default defineShard({
	strategy: async () => {
		const response = await Anthelion.ky('https://api.articulate.com/product-artifacts', {
			headers: { accept: 'application/vnd.articulate+json;version=2' },
		}).json<{ products: Array<Product> }>();
		const product = response.products
			.filter((product) => product.product_family === 'articulate_360')
			.sort((a, b) => Anthelion.compareVersions(b.version, a.version))[0];

		if (!product) {
			throw new Error('No Articulate 360 release');
		}
		return { version: product.version, data: product.package };
	},
	urls: [{ url: 'url', overrides: { Architecture: 'x64' } }],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.articulatesupport.com/article/Articulate-360-Desktop-App-Version-History',
	},
});
