export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mosquitto.org/download/',
		regex: /href=.*?mosquitto[._-](\d+(?:\.\d+)+)[._-]install[._-]windows/i,
	},
	urls: [
		'https://mosquitto.org/files/binary/win64/mosquitto-{version}-install-windows-x64.exe',
		'https://mosquitto.org/files/binary/win32/mosquitto-{version}-install-windows-x86.exe',
	],
});
