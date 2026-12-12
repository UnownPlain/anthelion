export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://streamer.bot/api/releases/streamer.bot',
		path: 'stable.version',
	},
	urls: ['stable.url'],
});
