export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://geth.ethereum.org/downloads',
		regex: / href=.[^"' >]*geth-windows-amd64-(?<version>\d+\.\d+\.\d+)-(?<hash>[0-9a-f]{8})\.exe/i,
	},
	urls: [
		'https://gethstore.blob.core.windows.net/builds/geth-windows-amd64-{version}-{captures.hash}.exe',
	],
});
