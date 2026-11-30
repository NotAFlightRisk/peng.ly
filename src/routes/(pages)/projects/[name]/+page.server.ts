import { error } from '@sveltejs/kit';
import { moreApps } from '#lib/config.js';
import { projects } from '#lib/projects.server.js';
import { readme } from '#lib/readme.server.js';

export const load = async ({ fetch, params }) => {
	const all = await projects(fetch);
	const project = all.find(({ name }) => name === params.name);
	if (!project) error(404);

	const i = all.indexOf(project);

	return {
		...project,
		// the one-liner's a bit short for Google, so it gets a touch more
		meta: `${project.description}. Free and open source, with the code on GitHub.`,
		image: project.screenshot,
		// it does its own title an' widths, so the hero can spread out
		bare: true,
		readme: await readme(fetch, project.repo),
		// the next ones first, so they all get a look-in
		more: [...all.slice(i + 1), ...all.slice(0, i)].slice(0, moreApps.max)
	};
};
