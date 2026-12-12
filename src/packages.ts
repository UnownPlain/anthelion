import { readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import '@/globals';
import type { Shard } from '@/schema/shard';

const packageId = /^[^./\\\s]+(?:\.[^./\\\s]+)+$/u;

export type PackageJob = { name: string; load: () => Shard | Promise<Shard> };

export async function packageJobs(directory: string, ids?: Array<string>) {
	const files = await readdir(directory, { withFileTypes: true });
	const importFile = <T>(file: string): Promise<{ default: T }> =>
		import(pathToFileURL(resolve(directory, file)).href);
	const selected = ids && new Set(ids.flatMap((id) => [id, id + '.Font']));
	const jobs = new Map<string, PackageJob>();
	function add(name: string, load: PackageJob['load']) {
		if (jobs.has(name)) {
			throw new Error(`Duplicate package: ${name}`);
		}
		jobs.set(name, { name, load });
	}

	for (const fileInfo of files) {
		const file = fileInfo.name;
		if (!fileInfo.isFile() || !file.endsWith('.ts')) {
			continue;
		}
		const name = file.slice(0, -3);
		const whole = !selected || selected.has(name);
		if (!name.endsWith('.Group')) {
			if (whole) {
				add(name, async () => (await importFile<Shard>(file)).default);
			}
			continue;
		}

		const prefix = name.slice(0, -'.Group'.length);
		const belongs = (id: string) => id === prefix || id.startsWith(prefix + '.');
		if (!whole && !ids?.some(belongs)) {
			continue;
		}
		const entries = Object.entries((await importFile<Record<string, Shard>>(file)).default);
		if (!entries.length) {
			throw new Error(`Empty shard group: ${file}`);
		}
		for (const [id, definition] of entries) {
			if (!packageId.test(id) || !belongs(id)) {
				throw new Error(`${id} does not belong in ${file}`);
			}
			if (whole || selected?.has(id)) {
				add(id, () => definition);
			}
		}
	}
	return Array.from(jobs.values());
}
