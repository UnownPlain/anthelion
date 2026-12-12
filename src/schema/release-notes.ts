import { z } from 'zod';

import { browserRenderingOptionsSchema } from './browser-rendering';

export const ReleaseNotesSource = {
	Html: 'html',
	Markdown: 'markdown',
	PlainText: 'plain-text',
	Github: 'github',
	Json: 'json',
	Yaml: 'yaml',
	BrowserRendering: 'browser-rendering',
} as const;
export type ReleaseNotesSource = (typeof ReleaseNotesSource)[keyof typeof ReleaseNotesSource];

const nestedSource = z.enum(['html', 'markdown', 'plain-text']);
export type NestedReleaseNotesSource = z.infer<typeof nestedSource>;

const releaseNotesUrl = z.string().min(1);
const common = {
	sourceUrl: z.string(),
	releaseNotesUrl: releaseNotesUrl.optional(),
	characterLimit: z.int().positive().optional(),
	cleanup: z.boolean().default(true).optional(),
};
const nested = {
	sourceUrl: z.url(),
	releaseNotesUrl: releaseNotesUrl.optional(),
	path: z.string(),
	nestedSource,
	cleanup: z.boolean().optional(),
};
const github = z.object({
	source: z.literal('github'),
	owner: z.string().optional(),
	repo: z.string().optional(),
	tag: z.string().optional(),
	cleanup: z.boolean().default(false).optional(),
});
const sources = [
	z.object({
		source: z.literal('html'),
		...common,
		regex: z.instanceof(RegExp).optional(),
	}),
	z.object({ source: z.literal('markdown'), ...common }),
	z.object({ source: z.literal('plain-text'), ...common }),
	z.object({
		source: z.literal('browser-rendering'),
		...common,
		...browserRenderingOptionsSchema.omit({ url: true }).shape,
	}),
	z.object({ source: z.literal('json'), ...nested }),
	z.object({ source: z.literal('yaml'), ...nested }),
] as const;
const link = z.strictObject({ releaseNotesUrl });
export const releaseNotesSchema = z
	.union([z.discriminatedUnion('source', [...sources, github]), link])
	.optional();
export type ReleaseNotesInput = z.input<typeof releaseNotesSchema>;
export type ReleaseNotesConfig = z.output<typeof releaseNotesSchema>;
