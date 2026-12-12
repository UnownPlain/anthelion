export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LIJI32',
		repo: 'SameBoy',
	},
	urls: [
		'https://github.com/LIJI32/SameBoy/releases/download/v{version}/sameboy_winsdl_v{version}.zip',
	],
});
