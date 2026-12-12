export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://aka.ms/ttd/download',
		regex: /MainBundle Name="Microsoft\.TimeTravelDebugging" Version="(?<version>[^"]+)/i,
	},
	urls: ['https://windbg.download.prss.microsoft.com/dbazure/prod/{version|.|-}/TTD.msixbundle'],
});
