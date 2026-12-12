export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://learn.microsoft.com/en-us/azure/azure-arc/servers/agent-release-notes?accept=text/markdown',
		regex:
			/\[Windows\]\(https:\/\/gbl\.his\.arc\.azure\.com\/azcmagent\/(\d+(?:\.\d+)+)\/AzureConnectedMachineAgent\.msi\)/i,
	},
	urls: ['https://gbl.his.arc.azure.com/azcmagent/{version}/arcsetup.exe'],
});
