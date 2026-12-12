const stableRelease = (url: string) => async () => {
	const { Releases } = await Anthelion.ky(url).json<{
		Releases: Array<{ CategoryName: string; Version: string }>;
	}>();
	const release = Releases.find((r) => r.CategoryName === 'Stable');
	if (!release) {
		throw new Error('Missing stable release');
	}
	return { version: release.Version };
};

export default {
	'Proton.ProtonAuthenticator': defineShard({
		strategy: stableRelease('https://proton.me/download/authenticator/windows/version.json'),
		urls: [
			'https://proton.me/download/authenticator/windows/ProtonAuthenticator_{version}_x64_en-US.msi',
		],
	}),
	'Proton.ProtonMeet': defineShard({
		strategy: stableRelease('https://proton.me/download/meet/windows/version.json'),
		urls: ['https://proton.me/download/meet/windows/{version}/ProtonMeet-desktop.exe'],
	}),
	'Proton.ProtonPass': defineShard({
		strategy: stableRelease('https://proton.me/download/PassDesktop/windows/version.json'),
		urls: ['https://proton.me/download/pass/windows/ProtonPass_{version}.msix'],
	}),
	'Proton.ProtonVPN': defineShard({
		strategy: stableRelease('https://protonvpn.com/download/windows/x64/v1/version.json'),
		urls: [
			'https://vpn.protondownload.com/download/ProtonVPN_v{version}_x64.exe',
			'https://vpn.protondownload.com/download/ProtonVPN_v{version}_arm64.exe',
		],
	}),
};
