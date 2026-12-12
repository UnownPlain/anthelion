export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://vpn.mozilla.org/r/vpn/download/windows'],
		regex: /archive.mozilla.org\/pub\/vpn\/releases\/(\d+(?:\.\d+)+)\/windows\/MozillaVPN.msi/i,
	},
});
