import { site } from '#lib/config.js';
import type { Report } from '#lib/content.js';
import { once } from '#lib/once.server.js';

// the write-ups live over there, newest first, we just want the list
export const reports = (fetch: typeof globalThis.fetch) =>
	once('reports', async (): Promise<Report[]> => {
		const response = await fetch(new URL('/api/reports.json', site.research));
		if (!response.ok) throw new Error(`The security site gave us a ${response.status} for its reports`);
		const list: Report[] = (await response.json()).reports;
		return list.map(({ ghsa, cve, published, title, repo, url }) => ({ ghsa, cve, published, title, repo, url }));
	});
