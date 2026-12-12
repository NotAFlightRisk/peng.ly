import { site } from '#lib/config.js';
import type { Project } from '#lib/content.js';
import { once } from '#lib/once.server.js';

type Shot = { alt: string; width: number; height: number; dark: { small: string; large: string } };

type App = Pick<Project, 'name' | 'title' | 'logo' | 'featured' | 'topics' | 'created'> & {
	tagline: string;
	order: number | null;
	url: string;
	site: string | null;
	repo: string;
	stars: number;
	language: string | null;
	licence: string | null;
	updated: string;
	screenshots: Shot[];
};

// no order means the back o' the queue
const place = ({ order }: App) => order ?? Infinity;

// the dark 'uns, to match us, or the light one if that's all it's got
const screenshot = ({ alt, width, height, dark: { small, large } }: Shot) => ({
	src: large,
	srcset: `${small} 800w, ${large} 1600w`,
	alt,
	width,
	height
});

const project = (app: App): Project => ({
	name: app.name,
	title: app.title,
	description: app.tagline,
	repo: new URL(app.repo).pathname.slice(1),
	site: app.site ?? undefined,
	portfolio: app.url,
	logo: app.logo,
	screenshot: app.screenshots[0] && screenshot(app.screenshots[0]),
	featured: app.featured,
	topics: app.topics,
	created: app.created,
	stats: {
		stars: app.stars,
		language: app.language ?? undefined,
		licence: app.licence ?? undefined,
		updated: app.updated
	}
});

// the portfolio keeps the list, featured ones first in the order it likes 'em, then most starred
export const projects = (fetch: typeof globalThis.fetch) =>
	once('projects', async () => {
		const response = await fetch(new URL('/api/apps.json', site.portfolio));
		if (!response.ok) throw new Error(`The portfolio gave us a ${response.status} for its apps`);
		const apps: App[] = (await response.json()).apps;
		const featured = apps.filter((app) => app.featured).sort((a, b) => place(a) - place(b));
		return [...featured, ...apps.filter((app) => !app.featured)].map(project);
	});
