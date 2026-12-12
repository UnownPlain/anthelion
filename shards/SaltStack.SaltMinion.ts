export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://packages.broadcom.com/artifactory/saltproject-generic/windows/',
		regex: /href=["']?(\d+(?:\.\d+)*)\/?["' >]/i,
	},
	urls: [
		'https://packages.broadcom.com/artifactory/saltproject-generic/windows/{version}/Salt-Minion-{version}-Py3-AMD64-Setup.exe',
		'https://packages.broadcom.com/artifactory/saltproject-generic/windows/{version}/Salt-Minion-{version}-Py3-AMD64.msi',
	],
});
