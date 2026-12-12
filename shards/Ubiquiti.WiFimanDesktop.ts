export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky
			.post('https://community.svc.ui.com/', {
				json: { query: 'query { releases(tags: ["wifiman"]) { items { title version } } }' },
			})
			.json<{
				data: { releases: { items: Array<{ version: string; title: string }> } };
			}>();
		const release = data.releases.items.find((r) => r.title.includes('Desktop'));
		if (!release) {
			throw new Error('No desktop release');
		}
		return { version: release.version };
	},
	urls: ['amd64', 'arm64'].map(
		(arch) => `https://desktop.wifiman.com/wifiman-desktop-{version}-${arch}.exe`,
	),
});
