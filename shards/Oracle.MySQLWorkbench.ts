export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dev.mysql.com/downloads/workbench/?os=3&tpl=files',
		regex: /mysql-workbench-v?(\d+(?:\.\d+)+)-winx64\.msi/i,
	},
	urls: ['https://cdn.mysql.com/Downloads/MySQLGUITools/mysql-workbench-{version}-winx64.msi'],
});
