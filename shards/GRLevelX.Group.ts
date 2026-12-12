function installer(file: string) {
	const url = `https://www.grlevelx.com/downloads/${file}`;
	return defineShard({
		strategy: 'static',
		state: { source: 'response-header', url, header: 'etag' },
		version: { source: 'product' },
		urls: [url],
		replace: true,
	});
}

export default {
	'GRLevelX.GR2Analyst': installer('gr2analyst_3_setup.exe'),
	'GRLevelX.GREarth': installer('grearth_3_setup.exe'),
	'GRLevelX.GRLevel3': installer('grlevel3_3_setup.exe'),
};
