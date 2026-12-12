function routerOS(...files: Array<string>) {
	const base = 'https://download.mikrotik.com/routeros/{version}';
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://cdn.mikrotik.com/routeros/latest-stable.rss',
			regex: /<title>RouterOS\s+v?(\d+(?:\.\d+)+)/i,
		},
		urls: files.map((file) => `${base}/${file}`),
		releaseNotes: { source: 'plain-text', sourceUrl: `${base}/CHANGELOG`, cleanup: false },
	});
}

export default {
	'Mikrotik.Flashfig': routerOS('flashfig.exe'),
	'Mikrotik.Netinstall': routerOS('netinstall-{version}.zip', 'netinstall64-{version}.zip'),
	'Mikrotik.TheDude': routerOS('dude-install-{version}.exe'),
};
