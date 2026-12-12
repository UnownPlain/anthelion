export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.aws.amazon.com/vpn/latest/clientvpn-user/client-vpn-connect-windows-release-notes.html',
		regex: /https:\/\/[a-z0-9-]+\.cloudfront\.net\/WPF\/(\d+(?:\.\d+)+)\/AWS_VPN_Client\.msi/i,
	},
	urls: [
		'https://d3c4iklh14o4hj.cloudfront.net/WPF/{version}/AWS_VPN_Client.msi',
		'https://d3c4iklh14o4hj.cloudfront.net/WPF_ARM64/{version}/AWS_VPN_Client_ARM64.msi',
	],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl:
			'https://docs.aws.amazon.com/vpn/latest/clientvpn-user/client-vpn-connect-windows-release-notes.html',
		regex: Anthelion.htmlRegex`<td\b[^>]*>\s*${version}\s*</td>\s*<td\b[^>]*>([\s\S]*?)</td>`,
		cleanup: false,
	}),
});
