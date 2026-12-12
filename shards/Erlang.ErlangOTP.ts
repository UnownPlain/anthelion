export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'erlang',
		repo: 'otp',
	},
	urls: ['https://github.com/erlang/otp/releases/download/OTP-{version}/otp_win64_{version}.exe'],
	versionRemove: 'OTP-',
});
