const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');

const modifiedDate = (url: string) => async () => {
	const { headers } = await Anthelion.ky.head(url);
	const data = headers.get('last-modified');
	if (!data) {
		throw new Error('Missing Last-Modified');
	}

	// HTTP dates use English month names and GMT.
	const [, day, month, year] = data.split(' ');
	const date = Temporal.PlainDate.from(
		{ year: Number(year), month: months.indexOf(month ?? '') + 1, day: Number(day) },
		{ overflow: 'reject' },
	);
	return { version: date.toString(), data };
};

const archive = (name: string) => `https://download.sysinternals.com/files/${name}.zip`;

function tool(name: string, executable: string) {
	const url = archive(name);
	return defineShard({
		strategy: 'static',
		state: { source: 'response-header', url, header: 'etag' },
		version: { source: 'product' },
		urls: [{ url, nestedInstallerMatches: [executable] }],
		replace: true,
	});
}

const psTools = archive('PSTools');
const suite = archive('SysinternalsSuite');

export default {
	'Microsoft.Sysinternals.Autologon': tool('AutoLogon', 'Autologon.exe'),
	'Microsoft.Sysinternals.Autoruns': tool('Autoruns', 'Autoruns.exe'),
	'Microsoft.Sysinternals.BGInfo': tool('BGInfo', 'Bginfo.exe'),
	'Microsoft.Sysinternals.Ctrl2Cap': tool('Ctrl2Cap', 'ctrl2cap.exe'),
	'Microsoft.Sysinternals.DebugView': tool('DebugView', 'Dbgview.exe'),
	'Microsoft.Sysinternals.Desktops': tool('Desktops', 'Desktops.exe'),
	'Microsoft.Sysinternals.FindLinks': tool('FindLinks', 'FindLinks.exe'),
	'Microsoft.Sysinternals.Handle': tool('Handle', 'handle.exe'),
	'Microsoft.Sysinternals.MoveFile': tool('PendMoves', 'movefile.exe'),
	'Microsoft.Sysinternals.PendMoves': tool('PendMoves', 'pendmoves.exe'),
	'Microsoft.Sysinternals.ProcessExplorer': tool('ProcessExplorer', 'procexp.exe'),
	'Microsoft.Sysinternals.ProcessMonitor': tool('ProcessMonitor', 'Procmon.exe'),
	'Microsoft.Sysinternals.PsTools': defineShard({
		strategy: modifiedDate(psTools),
		replace: true,
		urls: [{ url: psTools, nestedInstallerMatches: ['PsExec.exe'] }],
		state: ({ data }) => data,
	}),
	'Microsoft.Sysinternals.RAMMap': tool('RAMMap', 'RAMMap.exe'),
	'Microsoft.Sysinternals.RDCMan': tool('RDCMan', 'RDCMan.exe'),
	'Microsoft.Sysinternals.RegJump': tool('RegJump', 'regjump.exe'),
	'Microsoft.Sysinternals.SDelete': tool('SDelete', 'sdelete.exe'),
	'Microsoft.Sysinternals.Sigcheck': tool('Sigcheck', 'sigcheck.exe'),
	'Microsoft.Sysinternals.Strings': tool('Strings', 'strings.exe'),
	'Microsoft.Sysinternals.Suite': defineShard({
		strategy: modifiedDate(suite),
		replace: true,
		urls: [suite, archive('SysinternalsSuite-ARM64')],
	}),
	'Microsoft.Sysinternals.Sysmon': tool('Sysmon', 'Sysmon.exe'),
	'Microsoft.Sysinternals.TCPView': tool('TCPView', 'tcpview.exe'),
	'Microsoft.Sysinternals.VMMap': tool('VMMap', 'vmmap.exe'),
	'Microsoft.Sysinternals.Whois': tool('WhoIs', 'whois.exe'),
	'Microsoft.Sysinternals.ZoomIt': tool('ZoomIt', 'ZoomIt.exe'),
};
