export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DNSCrypt',
		repo: 'dnscrypt-proxy',
	},
	urls: [
		'https://github.com/DNSCrypt/dnscrypt-proxy/releases/download/{version}/dnscrypt-proxy-win32-{version}.zip',
		'https://github.com/DNSCrypt/dnscrypt-proxy/releases/download/{version}/dnscrypt-proxy-win64-{version}.zip',
		'https://github.com/DNSCrypt/dnscrypt-proxy/releases/download/{version}/dnscrypt-proxy-winarm-{version}.zip',
		'https://github.com/DNSCrypt/dnscrypt-proxy/releases/download/{version}/dnscrypt-proxy-x64-{version}.msi',
		'https://github.com/DNSCrypt/dnscrypt-proxy/releases/download/{version}/dnscrypt-proxy-x86-{version}.msi',
	],
});
