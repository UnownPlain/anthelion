export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CircleCI-Public',
		repo: 'circleci-cli',
	},
	urls: [
		'https://github.com/CircleCI-Public/circleci-cli/releases/download/v{version}/circleci-cli_{version}_windows_amd64.zip',
		'https://github.com/CircleCI-Public/circleci-cli/releases/download/v{version}/circleci-cli_{version}_windows_arm64.zip',
	],
});
