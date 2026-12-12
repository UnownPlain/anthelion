export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		project: 'geoserver',
		method: 'rss',
		file: 'GeoServer-{version}-winsetup.exe',
	},
	urls: [
		'https://sourceforge.net/projects/geoserver/files/GeoServer/{version}/GeoServer-{version}-winsetup.exe/download',
	],
});
