export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JohannesKaufmann',
		repo: 'html-to-markdown',
	},
	urls: [
		'https://github.com/JohannesKaufmann/html-to-markdown/releases/download/v{version}/html-to-markdown_Windows_i386.zip',
		'https://github.com/JohannesKaufmann/html-to-markdown/releases/download/v{version}/html-to-markdown_Windows_x86_64.zip',
		'https://github.com/JohannesKaufmann/html-to-markdown/releases/download/v{version}/html-to-markdown_Windows_arm64.zip',
	],
});
