export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.live.ledger.com/latest.yml',
	},
});
