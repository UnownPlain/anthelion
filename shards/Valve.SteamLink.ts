const base = 'https://media.steampowered.com/steamlink/windows';

const url = `${base}/latest/SteamLink.zip`;
const nestedInstallerMatches = ['SteamLink.msi'];

export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	state: { source: 'response-header', url, header: 'etag' },
	urls: async () => {
		const komac = await Anthelion.getKomac();
		const { installers } = await komac.analyzeInstaller({ url, nestedInstallerMatches });
		const version = Anthelion.parseString(installers[0]?.appsAndFeaturesEntries[0]?.displayVersion);
		return [
			{ url: `${base}/SteamLink-${version}.zip`, architecture: 'x86', nestedInstallerMatches },
		];
	},
});
