export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'biomejs',
		repo: 'biome',
		method: 'api-list',
		tagRegex: /^@biomejs\/biome@/,
	},
	urls: [
		'https://github.com/biomejs/biome/releases/download/@biomejs/biome@{version}/biome-win32-x64.exe',
		'https://github.com/biomejs/biome/releases/download/@biomejs/biome@{version}/biome-win32-arm64.exe',
	],
});
