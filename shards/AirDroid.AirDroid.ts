export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://srv3.airdroid.com/p20/web/getbinaryredirect?type=exe&channel=&version='],
		regex: /AirDroid_Desktop_Client_(\d+(?:\.\d+)+)\.exe/i,
	},
});
