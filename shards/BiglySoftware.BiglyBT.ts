export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BiglySoftware',
		repo: 'BiglyBT',
	},
	urls: [
		'https://github.com/BiglySoftware/BiglyBT/releases/download/v{version}/GitHub_BiglyBT_Windows_NoJRE.exe',
		'https://github.com/BiglySoftware/BiglyBT/releases/download/v{version}/GitHub_Legacy_BiglyBT_Installer32.exe',
	],
});
