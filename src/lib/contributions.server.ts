import { site } from '#lib/config.js';
import { byRepo, gh } from '#lib/github.server.js';
import { once } from '#lib/once.server.js';

const query = `query ($login: String!, $after: String) {
	user(login: $login) {
		pullRequests(states: MERGED, first: 100, after: $after) {
			pageInfo { hasNextPage endCursor }
			nodes { number title mergedAt repository { nameWithOwner } }
		}
	}
}`;

type Found = { number: number; title: string; mergedAt: string; repository: { nameWithOwner: string } };

// every PR o' mine that went in, wherever it went, newest first
const pulls = (fetch: typeof globalThis.fetch) =>
	once('pulls', async () => {
		const found: Found[] = [];
		let after: string | null = null;

		do {
			const { data } = await gh(fetch, 'graphql', { query, variables: { login: site.github, after } });
			const { nodes, pageInfo } = data.user.pullRequests;
			found.push(...nodes);
			after = pageInfo.hasNextPage ? pageInfo.endCursor : null;
		} while (after);

		found.sort((a, b) => b.mergedAt.localeCompare(a.mergedAt));

		return found.map(({ number, title, mergedAt, repository }) => ({
			repo: repository.nameWithOwner,
			number,
			title,
			merged: mergedAt
		}));
	});

const ours = (repo: string) => repo.startsWith(`${site.github}/`);

// PRs into other people's repos, an' into me own
export const theirs = async (fetch: typeof globalThis.fetch) =>
	(await pulls(fetch)).filter(({ repo }) => !ours(repo));
export const mine = async (fetch: typeof globalThis.fetch) =>
	(await pulls(fetch)).filter(({ repo }) => ours(repo));

export const merged = async (fetch: typeof globalThis.fetch) => byRepo(await theirs(fetch));
