export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.sublimemerge.com/updates/stable_update_check',
		path: 'latest_version',
	},
	urls: [
		'https://download.sublimetext.com/sublime_merge_build_{version}_x64_setup.exe',
		'https://download.sublimetext.com/sublime_merge_build_{version}_x64.zip',
	],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://www.sublimemerge.com/download',
		regex: Anthelion.htmlRegex`<article\b[^>]*>\s*<h3>Build ${version}</h3>\s*<div class="release-date">[^<]*</div>([\s\S]*?)</article>`,
		cleanup: false,
	}),
});
