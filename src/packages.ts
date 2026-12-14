import { readdir } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import '@/globals';
import type { Shard } from '@/schema/shard';

const packageId = /^[^./\\\s]+(?:\.[^./\\\s]+)+$/u;

export type PackageJob = { name: string; load: () => Shard | Promise<Shard> };

function importFile<T>(path: string): Promise<{ default: T }> {
	return import(pathToFileURL(resolve(path)).href);
}

function belongsToGroup(id: string, prefix: string) {
	return id === prefix || id.startsWith(prefix + '.');
}

export async function loadGroup(path: string): Promise<Record<string, Shard>> {
	const file = basename(path);
	const prefix = basename(file, '.Group.ts');
	const { default: members } = await importFile<Record<string, Shard>>(path);
	const ids = Object.keys(members);
	if (!ids.length) {
		throw new Error(`Empty shard group: ${file}`);
	}
	for (const id of ids) {
		if (!packageId.test(id) || !belongsToGroup(id, prefix)) {
			throw new Error(`${id} does not belong in ${file}`);
		}
	}
	return members;
}

export async function packageJobs(directory: string, ids?: Array<string>) {
	const files = await readdir(directory, { withFileTypes: true });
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
				add(name, async () => (await importFile<Shard>(resolve(directory, file))).default);
			}
			continue;
		}

		const prefix = name.slice(0, -'.Group'.length);
		if (!whole && !ids?.some((id) => belongsToGroup(id, prefix))) {
			continue;
		}
		const members = await loadGroup(resolve(directory, file));
		for (const [id, definition] of Object.entries(members)) {
			if (whole || selected?.has(id)) {
				add(id, () => definition);
			}
		}
	}
	return Array.from(jobs.values());
}
