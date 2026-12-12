const url = 'https://www.acrylicwifi.com/AcrylicWifi/downloads/AcrylicDownload.php';

export default defineShard({
	strategy: async () => {
		const { headers } = await Anthelion.ky(url);
		const {
			groups: [version],
		} = Anthelion.match(
			headers.get('content-disposition'),
			/filename=AcrylicInstaller_(\d+(?:\.\d+)+)_Generic\.exe/i,
		);
		return { version };
	},
	urls: [url],
	replace: true,
});
