export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: {
		id: 108_685,
		regex: /^MicrosoftScout-Windows-\d+(?:\.\d+)+-(?:arm64|x64)-Setup\.exe$/i,
	},
});
