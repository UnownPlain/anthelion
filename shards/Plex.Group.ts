function plexClient(feed: number) {
	return defineShard({
		strategy: 'json',
		json: { url: `https://plex.tv/api/downloads/${feed}.json`, path: 'computer.Windows.version' },
		version: ({ version }) => version.replace(/-.*/, '').split('.').slice(0, -1).join('.'),
		urls: ['computer.Windows.releases.0.url'],
	});
}

export default {
	'Plex.Plex': plexClient(6),
	'Plex.PlexHTPC': plexClient(7),
};
