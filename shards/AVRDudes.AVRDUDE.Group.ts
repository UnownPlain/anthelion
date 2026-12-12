function avrdude(asset: RegExp) {
	return defineShard({
		strategy: 'github-release',
		github: { owner: 'avrdudes', repo: 'avrdude', method: 'api-latest', assetRegex: asset },
		releaseNotes: { source: 'github', cleanup: true },
	});
}

export default {
	'AVRDudes.AVRDUDE': avrdude(/windows[-_.](?:x86|x64|arm64)\.zip$/i),
	'AVRDudes.AVRDUDE.MinGW': avrdude(/windows[-_.]mingw[-_.]x64\.zip$/i),
	'AVRDudes.AVRDUDE.MinGW.Clang': avrdude(/windows[-_.]mingw[-_.]clang[-_.]x64\.zip$/i),
	'AVRDudes.AVRDUDE.MinGW.UCRT': avrdude(/windows[-_.]mingw[-_.]ucrt[-_.]x64\.zip$/i),
};
