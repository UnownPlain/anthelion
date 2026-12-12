export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gottcode',
		repo: 'focuswriter',
	},
	urls: ['https://gottcode.org/focuswriter/FocusWriter_{version}.exe'],
});
