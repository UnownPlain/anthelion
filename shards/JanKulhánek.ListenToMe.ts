const base = 'https://github.com/jank2/ListenToMe/releases/latest/download';

export default defineShard({
	strategy: async () => {
		const komac = await Anthelion.getKomac();
		const { versions } = await komac.analyzeInstaller({ url: `${base}/ListenToMe_Setup.exe` });
		return { version: Anthelion.parseString(versions.product) };
	},
	urls: async () => {
		const response = await Anthelion.ky(`${base}/ListenToMe.exe`, {
			redirect: 'manual',
			throwHttpErrors: false,
		});
		return [Anthelion.parseString(response.headers.get('location'))];
	},
});
