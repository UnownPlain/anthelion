export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://onlineservices.epicgames.com/api/cosmos/sdk',
		path: 'results.c_sharp.version',
	},
	version: ({ version }) => Anthelion.match(version, /^(\d+(?:\.\d+)+)-CL\d+$/i).groups[0],
	urls: [
		'https://onlineservices.epicgames.com/api/cosmos/sdk/download?archive_id={data.results.c_sharp.archive_id}&archive_type={data.results.c_sharp.archive_type}',
	],
	releaseNotes: {
		source: 'browser-rendering',
		sourceUrl: 'https://dev.epicgames.com/docs/epic-online-services/release-notes',
		waitUntil: 'networkidle2',
		characterLimit: 25_000,
	},
});
