export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cisco-Talos',
		repo: 'clamav',
	},
	urls: [
		'https://github.com/Cisco-Talos/clamav/releases/download/clamav-{version}/clamav-{version}.win.win32.msi',
		'https://github.com/Cisco-Talos/clamav/releases/download/clamav-{version}/clamav-{version}.win.x64.msi',
		'https://github.com/Cisco-Talos/clamav/releases/download/clamav-{version}/clamav-{version}.win.arm64.msi',
	],
	versionRemove: 'clamav-',
});
