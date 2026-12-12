export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gstreamer.freedesktop.org/download/#windows',
		regex:
			/href=["']?\/data\/pkg\/windows\/(\d+(?:\.\d+)+)\/msvc\/gstreamer-1\.0-msvc-x86_64-\1\.exe(?:["']|[\s>])/i,
	},
	urls: [
		'https://gstreamer.freedesktop.org/data/pkg/windows/{version}/msvc/gstreamer-1.0-msvc-x86-{version}.exe',
		'https://gstreamer.freedesktop.org/data/pkg/windows/{version}/msvc/gstreamer-1.0-msvc-x86_64-{version}.exe',
		'https://gstreamer.freedesktop.org/data/pkg/windows/{version}/msvc/gstreamer-1.0-msvc-arm64-{version}.exe',
	],
});
