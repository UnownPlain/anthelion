export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.softwareok.com/pad_en/FontViewOK.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: [
		'https://www.softwareok.com/Download/FontViewOK_Portable.zip',
		'https://www.softwareok.com/Download/FontViewOK_Portable_x64.zip',
	],
	replace: true,
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://www.softwareok.com/?seite=Freeware/FontViewOK/History',
		regex: Anthelion.htmlRegex`<b>New in version ${version}\s*//[^<]*</b>([\s\S]*?)(?=<!--|<b>New in version\b|<div\b)`,
		cleanup: false,
	}),
});
