function defineFfmpegShard(variant: 'static' | 'shared') {
	// Upstream retains the final autobuild of each month.
	const month = Temporal.Now.plainDateISO('UTC').subtract({ months: 1 }).toPlainYearMonth();
	const tag = new RegExp(`^autobuild-(${month.toString()}-\\d{2})-\\d{2}-\\d{2}$`);
	const suffix = variant === 'shared' ? '-shared' : '';
	const asset = new RegExp(
		`^ffmpeg-(N-\\d+-g[a-f0-9]+)-win(?:32|64|arm64)-gpl${suffix}\\.zip$`,
		'i',
	);
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'yt-dlp',
			repo: 'FFmpeg-Builds',
			method: 'api-list',
			tagRegex: tag,
			assetRegex: asset,
		},
		version: ({ github }) => {
			const build = Anthelion.match(
				github.assetNames().find((name) => asset.test(name)),
				asset,
			).groups[0];
			const date = Anthelion.match(github.rawTag, tag).groups[0];
			return `${build}-${date.replaceAll('-', '')}`;
		},
		releaseNotes: { source: 'github', cleanup: true },
	});
}

export default {
	'yt-dlp.FFmpeg': defineFfmpegShard('static'),
	'yt-dlp.FFmpeg.Shared': defineFfmpegShard('shared'),
};
