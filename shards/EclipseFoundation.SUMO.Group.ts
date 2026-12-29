function sumo(variant: 'win64' | 'win64extra') {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://eclipse.dev/sumo/docs/Downloads.html',
			regex: new RegExp(
				String.raw`href=["']https://sourceforge\.net/projects/sumo/files/sumo/version%20(\d+(?:\.\d+)+)/sumo-${variant}-\1\.msi/download["']`,
				'i',
			),
		},
		urls: [
			{
				url: `https://downloads.sourceforge.net/project/sumo/sumo/version%20{version}/sumo-${variant}-{version}.msi`,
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
