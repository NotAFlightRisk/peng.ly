<script lang="ts">
	import { links } from '#lib/config.js';
	import Bluesky from '~icons/simple-icons/bluesky';
	import Dev from '~icons/simple-icons/devdotto';
	import Github from '~icons/simple-icons/github';
	import Mastodon from '~icons/simple-icons/mastodon';

	const icons = { GitHub: Github, Mastodon, Bluesky, DEV: Dev };
</script>

<ul>
	{#each links as { name, url, color } (url)}
		{@const Icon = icons[name as keyof typeof icons]}
		<li>
			<a href={url} target="_blank" rel="me" title={name} aria-label={name} style:--brand={color}>
				<Icon aria-hidden="true" />
			</a>
		</li>
	{/each}
</ul>

<style>
	ul {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--gap);
	}

	/* puts on its team colours when you 'over */
	a {
		display: grid;
		place-items: center;
		width: var(--action-height);
		aspect-ratio: 1;
		border-radius: var(--radius);
		background: var(--card);
		box-shadow: var(--panel-shadow);
		color: var(--muted);
		transition:
			background var(--hover-transition),
			color var(--hover-transition);

		&:hover {
			background: var(--brand);
			color: var(--white);
		}

		> :global(svg) {
			width: var(--icon-size);
			height: var(--icon-size);
		}
	}
</style>
