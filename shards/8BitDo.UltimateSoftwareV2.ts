export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://app.8bitdo.com/',
		regex:
			/href="https:\/\/support\.8bitdo\.com\/bd-uploads\/files\/ultimate_soft\/8BitDo[._-]Ultimate[._-]Software[._-]V2[._-]Windows[._-]V(\d+(?:\.\d+)+)\.zip"/i,
	},
	urls: [
		{
			url: 'https://support.8bitdo.com/bd-uploads/files/ultimate_soft/8BitDo_Ultimate_Software_V2_Windows_V{version}.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});
