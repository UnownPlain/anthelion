import { getLatestRelease } from '@/github.ts';
import { match } from '@/helpers.ts';
import { ReleaseNotesSource } from '@/schema/release-notes.ts';
import { defineShard } from '@/schema/script-shard.ts';

export function defineFfmpegShard(variant: 'static' | 'shared') {
	return defineShard(async () => {
		const owner = 'yt-dlp';
		const repo = 'FFmpeg-Builds';
		// Upstream retains the final autobuild of each month.
		const month = Temporal.Now.plainDateISO('UTC')
			.subtract({ months: 1 })
			.toPlainYearMonth()
			.toString();
		const tagPattern = new RegExp(`^autobuild-(${month}-\\d{2})-\\d{2}-\\d{2}$`, 'i');
		const suffix = variant === 'shared' ? '-shared' : '';
		const assetPattern = new RegExp(
			`^ffmpeg-(N-\\d+-g[a-f0-9]+)-win(?:32|64|arm64)-gpl${suffix}\\.zip$`,
			'i',
		);
		const release = await getLatestRelease({
			owner,
			repo,
			tagRegex: tagPattern.source,
			assetRegex: assetPattern.source,
		});

		const asset = release.assetNames().find((name) => assetPattern.test(name));
		if (!asset) {
			throw new Error(`No ${variant} Windows installers found in ${release.rawTag}`);
		}
		const {
			groups: [build],
		} = match(asset, assetPattern);
		const {
			groups: [date],
		} = match(release.rawTag, tagPattern);

		return {
			version: `${build}-${date.replaceAll('-', '')}`,
			urls: release.urls,
			releaseNotes: {
				source: ReleaseNotesSource.Github,
				owner,
				repo,
				tag: release.rawTag,
				cleanup: true,
			},
		};
	});
}

export default defineFfmpegShard('static');
