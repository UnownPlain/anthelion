import { releaseNotesToPlainText } from '@unownplain/anthelion-komac';
import ky from 'ky';

import { getPath } from '@/helpers.ts';
import { defineShard } from '@/schema/script-shard.ts';
import { json } from '@/strategies.ts';

const releaseNotesPage = 'https://marketplace.logi.com/releasenotes/optionsplus/en';
type Release = {
	version: string;
	sections: { title: string; note: string }[];
};

export default defineShard(async () => {
	const { version } = await json({
		url: 'https://updates.optionsplus.logitechg.com/pipeline/v2/update/optionsplus5/win/public/update.json',
		path: 'version',
	});

	return {
		version,
		urls: () => [
			'https://download01.logi.com/web/ftp/pub/techsupport/optionsplus/logioptionsplus_installer.exe',
		],
		replace: true,
		releaseNotes: async () => {
			const page = await ky(releaseNotesPage).text();
			const embeddedData = /<script\b[^>]*\bid="__NEXT_DATA__"[^>]*>([^<]+)<\/script>/i.exec(
				page,
			)?.[1];
			if (!embeddedData) {
				return { releaseNotesUrl: releaseNotesPage };
			}

			const releases = getPath(JSON.parse(embeddedData), 'props.pageProps.releaseNotes') as
				| Release[]
				| undefined;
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
				releaseNotes: (await releaseNotesToPlainText(markdown, 'markdown')) || undefined,
				releaseNotesUrl: `${releaseNotesPage}#${encodeURIComponent(release.version)}`,
			};
		},
	};
});
