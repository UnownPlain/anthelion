export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://api.nuget.org/v3-flatcontainer/microsoft.gameinput/index.json',
		regex: /"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://globalcdn.nuget.org/packages/microsoft.gameinput.{version}.nupkg'],
});
