function sumo(variant: 'win64' | 'win64extra') {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://sumo.dlr.de/docs/Downloads.php#windows',
			regex: new RegExp(
				String.raw`href=.[^"' >]*?releases/v?(\d+(?:\.\d+)+)/sumo-${variant}-\1\.msi`,
				'i',
			),
		},
		urls: [
			{
				url: `https://sumo.dlr.de/releases/{version}/sumo-${variant}-{version}.msi`,
				overrides: {
					...(variant === 'win64extra' && { Architecture: 'x64' }),
					AppsAndFeaturesEntries: [{ DisplayName: null, UpgradeCode: null }],
				},
			},
		],
	});
}

export default {
	'EclipseFoundation.SUMO': sumo('win64'),
	'EclipseFoundation.SUMO.Extra': sumo('win64extra'),
};
