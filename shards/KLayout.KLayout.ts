export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.klayout.de/build.html',
		regex:
			/href="https:\/\/www\.klayout\.org\/downloads\/Windows\/klayout[._-](\d+(?:\.\d+)+)[._-]win(?:32|64)[._-]install\.exe"/i,
	},
	urls: [
		'https://www.klayout.org/downloads/Windows/klayout-{version}-win64-install.exe',
		'https://www.klayout.org/downloads/Windows/klayout-{version}-win32-install.exe',
	],
});
