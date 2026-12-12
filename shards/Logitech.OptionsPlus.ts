const { z } = Anthelion;
const releaseNotesPage = 'https://marketplace.logi.com/releasenotes/optionsplus/en';
const releasesSchema = z
	.array(
		z.object({
			version: z.string(),
			sections: z.array(z.object({ title: z.string(), note: z.string() })),
		}),
	)
	.optional();

export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://updates.optionsplus.logitechg.com/pipeline/v2/update/optionsplus5/win/public/update.json',
		path: 'version',
	},
	urls: [
		'https://download01.logi.com/web/ftp/pub/techsupport/optionsplus/logioptionsplus_installer.exe',
	],
	replace: true,
	releaseNotes: async ({ version }) => {
		const page = await Anthelion.ky(releaseNotesPage).text();
		const embeddedData = /<script\b[^>]*\bid="__NEXT_DATA__"[^>]*>([^<]+)<\/script>/i.exec(
			page,
		)?.[1];
		const releases = embeddedData
			? Anthelion.getPath(JSON.parse(embeddedData), 'props.pageProps.releaseNotes', releasesSchema)
			: undefined;
		const release = releases?.find((entry) =>
			entry.version.match(/\b\d+(?:\.\d+)+\b/g)?.includes(version),
		);
		if (!release) {
			return { releaseNotesUrl: releaseNotesPage };
		}

		const markdown = release.sections
			.map(({ title, note }) => `## ${title}\n\n${note}`)
			.join('\n\n');
		return {
			releaseNotes: (await Anthelion.releaseNotesToPlainText(markdown, 'markdown')) || undefined,
			releaseNotesUrl: `${releaseNotesPage}#${encodeURIComponent(release.version)}`,
		};
	},
});
