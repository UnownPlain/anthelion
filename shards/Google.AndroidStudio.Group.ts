function androidStudio(channel: 'Release' | 'RC' | 'Canary') {
	return defineShard({
		ignoreOtherPrs: true,
		strategy: async () => {
			const releases = await Anthelion.ky('https://jb.gg/android-studio-releases-list.json').json<{
				content: {
					item: Array<{ channel: string; version: string; download: Array<{ link: string }> }>;
				};
			}>();
			const release = releases.content.item.find((item) => item.channel === channel);
			const link = release?.download.find((file) => file.link.endsWith('-windows.exe'))?.link;
			if (!release || !link) {
				throw new Error(`Missing Android Studio ${channel} installer`);
			}
			return { version: release.version, data: { link } };
		},
		urls: [
			{
				url: 'link',
				overrides: {
					Architecture: 'x64',
					...(channel !== 'Release' && { AppsAndFeaturesEntries: [], ProductCode: null }),
				},
			},
		],
		releaseNotes: { releaseNotesUrl: 'https://androidstudio.googleblog.com/' },
	});
}

export default {
	'Google.AndroidStudio': androidStudio('Release'),
	'Google.AndroidStudio.Beta': androidStudio('RC'),
	'Google.AndroidStudio.Canary': androidStudio('Canary'),
};
