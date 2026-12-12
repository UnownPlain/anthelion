export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alire-project',
		repo: 'alire',
	},
	urls: [
		'https://github.com/alire-project/alire/releases/download/v{version}/alr-{version}-installer-x86_64-windows.exe',
	],
});
