export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://www.thunderheadtech.com/WxClient/ReleaseNotes.html', {
			retry: {
				shouldRetry: ({ error }) => {
					if ('code' in error && error.code === 'ECONNRESET') {
						return true;
					}
				},
			},
		}).text();
		const {
			groups: [version],
		} = Anthelion.match(page, /<b>Version\s+(\d+(?:\.\d+)+):/i);
		// ARP combines the last two release components (1.9.1.2 → 1.9.12).
		return { version: version.replace(/^(\d+\.\d+\.\d+)\.(\d+)$/, '$1$2') };
	},
	urls: ['https://www.thunderheadtech.com/WxClient/WxCln{version|.|}.exe'],
	releaseNotes: { releaseNotesUrl: 'https://www.thunderheadtech.com/WxClient/ReleaseNotes.html' },
});
