const windowsDownloads = (name: string) => async () => {
	const { downloads } = await Anthelion.ky(
		'https://download.svc.ui.com/v1/software-downloads',
	).json<{
		downloads: Array<{ name: string; platform: string; version: string; file_url: string }>;
	}>();
	const data = downloads.filter((r) => r.platform === 'windows' && r.name.includes(name));
	if (!data[0]) {
		throw new Error(`No ${name} downloads`);
	}
	return { version: data[0].version, data };
};

export default {
	'Ubiquiti.UniFiNetworkServer': defineShard({
		strategy: windowsDownloads('UniFi Network Application'),
		urls: [
			{
				url: 'https://dl.ui.com/unifi/{version}/UniFi-installer.exe',
				overrides: { Architecture: 'x64' },
			},
		],
	}),
	'Ubiquiti.UniFiOSServer': defineShard({
		strategy: windowsDownloads('UniFi OS Server'),
		urls: ({ data }) => data.slice(0, 2).map((item) => item.file_url),
	}),
};
