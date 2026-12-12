export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://electorrent.vercel.app/update/exe/0.0.0',
		path: 'name',
	},
	urls: ['url'],
});
