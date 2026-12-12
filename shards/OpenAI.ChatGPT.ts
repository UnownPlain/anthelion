const base = 'https://persistent.oaistatic.com/codex-app-prod';

export default defineShard({
	strategy: async () => {
		const response = await Anthelion.ky.head(`${base}/ChatGPT-x64.msix`);
		return { version: Anthelion.parseString(response.headers.get('x-ms-meta-package_version')) };
	},
	urls: ['x64', 'arm64'].map((arch) => `${base}/releases/{version}/ChatGPT-${arch}.msix`),
});
