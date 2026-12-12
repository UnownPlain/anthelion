export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.cpuid.com/cpuid.ver',
		regex: /cpuz=(?<version>\d+\.\d+)\.(?<patch>\d+)\.\d+/i,
	},
	urls: [
		'https://download.cpuid.com/cpu-z/cpu-z_{packageVersion}-en.exe',
		'https://download.cpuid.com/cpu-z/cpu-z_{packageVersion}-cn.exe',
	],
	version: '{version}{captures.patch}',
	releaseNotes: ({ packageVersion }) => ({
		source: 'html',
		sourceUrl: 'https://www.cpuid.com/softwares/cpu-z.html#version-history',
		regex: Anthelion.htmlRegex`<div class="version">\s*<span>CPU-Z ${packageVersion}</span>\s*</div>(?:(?!<div class="version">)[\s\S])*?<div class="release-content">([\s\S]*?)(?=<div class="(?:links|custom-links)">|</div>)`,
		cleanup: false,
	}),
});
