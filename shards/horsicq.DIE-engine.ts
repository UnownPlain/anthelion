export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'horsicq',
		repo: 'DIE-engine',
	},
	urls: [
		'https://github.com/horsicq/DIE-engine/releases/download/{version}/die_win64_{version}.zip',
		'https://github.com/horsicq/DIE-engine/releases/download/{version}/die_win32_{version}.zip',
	],
	releaseNotes: {
		source: 'plain-text',
		sourceUrl:
			'https://raw.githubusercontent.com/horsicq/Detect-It-Easy/refs/heads/master/changelog.txt',
		releaseNotesUrl: 'https://github.com/horsicq/Detect-It-Easy/blob/master/changelog.txt',
		characterLimit: 5000,
	},
});
