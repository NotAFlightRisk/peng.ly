import { latestPosts } from '#lib/config.js';
import { contributions } from '#lib/content.js';
import { merged } from '#lib/contributions.server.js';
import { byRepo, gh } from '#lib/github.server.js';
import { blogPosts } from '#lib/posts.server.js';
import { projects } from '#lib/projects.server.js';
import { reports } from '#lib/reports.server.js';

export const load = async ({ fetch }) => {
	// only wanted for a count, so if GitHub's 'avin' a moment we carry on wivout it
	const all = merged(fetch).catch(() => []);

	const prs = await Promise.all(
		contributions.map(async (ref) => {
			const [repo, number] = ref.split('#');
			const { title } = await gh(fetch, `repos/${repo}/pulls/${number}`);
			return { repo, number: Number(number), title };
		})
	);
	const [posts, apps, advisories] = await Promise.all([blogPosts(fetch), projects(fetch), reports(fetch)]);

	return {
		contributions: byRepo(prs),
		total: (await all).flatMap(({ threads }) => threads).length,
		posts: posts.slice(0, latestPosts),
		postCount: posts.length,
		projects: apps.filter((project) => project.featured),
		projectCount: apps.length,
		// the front page only gets reports with a CVE number on 'em
		reports: advisories.filter(({ cve }) => cve),
		reportCount: advisories.length
	};
};
