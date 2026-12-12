export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GameTechDev',
		repo: 'PresentMon',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/GameTechDev/PresentMon/releases/download/v{version}/PresentMon-v{version}.msi',
	],
});
