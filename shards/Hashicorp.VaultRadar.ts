export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://releases.hashicorp.com/vault-radar/',
		regex: /href="\/vault-radar\/(\d+(?:\.\d+)+)\/"/i,
	},
	urls: [
		'https://releases.hashicorp.com/vault-radar/{version}/vault-radar_{version}_windows_amd64.zip',
		'https://releases.hashicorp.com/vault-radar/{version}/vault-radar_{version}_windows_arm64.zip',
	],
});
