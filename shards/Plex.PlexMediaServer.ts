export default defineShard({
	strategy: async () => {
		const {
			computer: { Windows: data },
		} = await Anthelion.ky('https://plex.tv/pms/downloads/5.json').json<{
			computer: { Windows: { version: string; releases: Array<{ build: string; url: string }> } };
		}>();
		return { version: data.version.replace(/-.*/, ''), data: data.releases };
	},
	urls: ({ data }) => [Anthelion.parseString(data.find((r) => r.build === 'windows-x86_64')?.url)],
});
