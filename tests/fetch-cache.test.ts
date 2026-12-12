import { expect, test, vi } from 'vitest';

import { createCachedFetch } from '@/fetch-cache';

const url = 'https://example.com/latest';

test('a cached HEAD probe cannot mask a download or a fresh version check', async () => {
	let version = '1';
	const fetch = createCachedFetch(async (input) => {
		const method = typeof input === 'object' && 'method' in input ? input.method : 'GET';
		return new Response(method === 'HEAD' ? null : 'installer', { headers: { etag: version } });
	});
	const probe = async (cache: RequestInit['cache'] = 'default') =>
		(await fetch(url, { method: 'HEAD', cache })).headers.get('etag');

	expect(await probe()).toBe('1');
	expect(await (await fetch(url)).text()).toBe('installer');
	version = '2';
	expect(await probe()).toBe('1');
	expect(await probe('no-store')).toBe('2');
	version = '3';
	expect(await probe('no-store')).toBe('3');
});

test('a transient upstream error cannot poison later requests for the same feed', async () => {
	const network = vi
		.fn<() => Promise<Response>>()
		.mockRejectedValueOnce(new Error('offline'))
		.mockResolvedValueOnce(new Response(null, { status: 503 }))
		.mockResolvedValueOnce(new Response('recovered'));
	const fetch = createCachedFetch(network);

	await expect(fetch(url)).rejects.toThrow('offline');
	expect((await fetch(url)).status).toBe(503);
	expect(await (await fetch(url)).text()).toBe('recovered');
});

test('a cancelled download cannot evict a replacement started before cancellation settles', async () => {
	const started = Promise.withResolvers<AbortSignal>();
	const pending = Promise.withResolvers<Response>();
	let downloads = 0;
	const fetch = createCachedFetch((request) => {
		downloads++;
		if (downloads === 1 && typeof request === 'object' && 'signal' in request) {
			started.resolve(request.signal);
			return pending.promise;
		}
		return Promise.resolve(new Response(`download ${downloads}`));
	});
	const first = new AbortController();
	const last = new AbortController();
	const a = fetch(url, { signal: first.signal });
	const b = fetch(url, { signal: last.signal });
	const signal = await started.promise;

	first.abort();
	await expect(a).rejects.toBe(first.signal.reason);
	expect(signal.aborted).toBe(false);
	last.abort();
	await expect(b).rejects.toBe(last.signal.reason);
	expect(signal.aborted).toBe(true);

	const replacement = fetch(url);
	pending.reject(new Error('cancelled download'));
	expect(await (await replacement).text()).toBe('download 2');
	expect(await (await fetch(url)).text()).toBe('download 2');
});
