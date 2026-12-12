export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://releases.jfrog.io/artifactory/jfrog-cli/v2-jf/',
		regex: /href="(\d+(?:\.\d+)+)\/"/i,
	},
	urls: [
		'https://releases.jfrog.io/artifactory/jfrog-cli/v2-jf/{version}/jfrog-cli-windows-amd64/jf.exe',
	],
});
