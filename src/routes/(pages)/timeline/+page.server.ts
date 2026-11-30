import { pages } from '#lib/config.js';
import { projects } from '#lib/projects.server.js';
import { timeline } from '#lib/timeline.server.js';

export const load = async ({ fetch }) => ({
	...pages.timeline,
	moments: await timeline(fetch),
	projects: await projects(fetch)
});
