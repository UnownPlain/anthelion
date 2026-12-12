export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://server.olvid.io/.well-known/server-config.json',
		path: 'app.latest_desktop',
	},
	version: ({ version }) => {
		const build = version.padStart(5, '0');
		return `${build.slice(0, -4)}.${Number(build.slice(-4, -2))}.${Number(build.slice(-2))}`;
	},
	urls: [
		'https://static.olvid.io/windows/Olvid-{packageVersion}.msi',
		'https://static.olvid.io/windows/Olvid-{packageVersion}.msix',
	],
});
