export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'librespeed',
		repo: 'speedtest-cli',
	},
	urls: [
		'https://github.com/librespeed/speedtest-cli/releases/download/v{version}/librespeed-cli_{version}_windows_386.zip',
		'https://github.com/librespeed/speedtest-cli/releases/download/v{version}/librespeed-cli_{version}_windows_amd64.zip',
		'https://github.com/librespeed/speedtest-cli/releases/download/v{version}/librespeed-cli_{version}_windows_arm64.zip',
	],
});
