import { panels } from '#lib/config.js';
import { projects } from '#lib/projects.server.js';

export const load = async ({ fetch }) => {
	const all = await projects(fetch);
	return {
		...panels.projects,
		// a grid of cards wants more room than a column of text
		wide: true,
		featured: all.filter((project) => project.featured),
		mini: all.filter((project) => !project.featured)
	};
};
