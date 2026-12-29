export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://github.com/nextcloud-releases/Office-DesktopEditors/releases/latest/download/nextcloud-office-appcast-windows.xml',
		path: 'rss.0.channel.0.item.0.sparkle:version.0',
	},
	urls: [
		'rss.0.channel.0.item.0.enclosure.0._attributes.url',
		'rss.0.channel.0.item.0.enclosure.1._attributes.url',
	],
});
