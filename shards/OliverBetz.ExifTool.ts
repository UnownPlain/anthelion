export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://oliverbetz.de/cms/files/Artikel/ExifTool-for-Windows/exiftool_latest_version.txt',
		regex: /(.*)/i,
	},
	urls: [
		{
			url: 'https://oliverbetz.de/cms/files/Artikel/ExifTool-for-Windows/ExifTool_install_{version}_32.exe',
			architecture: 'x86',
		},
		{
			url: 'https://oliverbetz.de/cms/files/Artikel/ExifTool-for-Windows/ExifTool_install_{version}_64.exe',
			architecture: 'x64',
		},
	],
});
