function ilSpy(channel: 'stable' | 'preview') {
	const preview = channel === 'preview';
	const pattern = preview
		? /^ILSpy_Installer_(\d+(?:\.\d+){3}-preview\d+)-(?:x64|arm64)\.msi$/i
		: /^ILSpy_Installer_(\d+(?:\.\d+){3})-(?:x64|arm64)\.msi$/i;

	const repo = { owner: 'icsharpcode', repo: 'ILSpy', assetRegex: /\.msi$/i };
	return defineShard({
		strategy: 'github-release',
		github: preview
			? { ...repo, method: 'api-list', kind: 'all', tagRegex: /preview/ }
			: { ...repo, method: 'api-latest' },
		version: ({ github }) => {
			const asset = github.assetNames().find((name) => name.endsWith('.msi'));
			return Anthelion.match(asset, pattern).groups[0];
		},
		releaseNotes: { source: 'github', cleanup: true },
		ignoreOtherPrs: !preview,
	});
}

export default {
	'icsharpcode.ILSpy': ilSpy('stable'),
	'icsharpcode.ILSpy.Preview': ilSpy('preview'),
};
