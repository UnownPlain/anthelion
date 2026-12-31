export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'd4vid87',
		repo: 'hookecho',
		method: 'api-latest',
	},
	version: ({ github }) => Anthelion.match(github.title, /^HookEcho (\d+\.\d+\.\d+)\b/).groups[0],
	state: { source: 'value', value: '{github.rawTag}' },
	replace: 'same-version',
	urls: [
		'https://github.com/d4vid87/hookecho/releases/download/{github.rawTag}/HookEcho-x86_64.msi',
		'https://github.com/d4vid87/hookecho/releases/download/{github.rawTag}/HookEcho-setup-x86_64.exe',
		'https://github.com/d4vid87/hookecho/releases/download/{github.rawTag}/hookecho-windows-x86_64.zip',
	],
});
