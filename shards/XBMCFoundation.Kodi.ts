export default defineShard({
	strategy: 'github-release',
	github: { owner: 'xbmc', repo: 'xbmc' },
	version: ({ github }) => `${github.tag.split('-')[0]}.0.0`,
	urls: [
		'https://mirrors.kodi.tv/releases/windows/win64/kodi-{github.tag}-x64.exe',
		'https://mirrors.kodi.tv/releases/windows/win32/kodi-{github.tag}-x86.exe',
	],
	releaseNotes: ({ github }) => ({
		source: 'html',
		sourceUrl: `https://kodi.tv/article/kodi-${github.tag.replaceAll('.', '-').toLowerCase()}-release/`,
	}),
});
