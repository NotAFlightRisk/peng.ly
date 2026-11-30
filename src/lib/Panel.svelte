<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		title: string;
		id?: string;
		href?: string;
		all?: { href: string };
		count?: number;
		children: Snippet;
	};
	let { title, id, href, all, count, children }: Props = $props();

	// nought, or no number at all, an' the button just says View all
	const tally = $derived(count ? ` (${count})` : '');
</script>

<section {id}>
	<header>
		<h2>{title}</h2>
		{#if href}
			<a class="button" href={all?.href ?? href} aria-label="View all{tally} {title}">View all{tally}</a>
		{/if}
	</header>
	<div>{@render children()}</div>
</section>

<style>
	section {
		overflow: hidden;
		border-radius: var(--radius);
		background: var(--card);
		box-shadow: var(--panel-shadow);
		/* a link straight to one leaves a bit o' room up top */
		scroll-margin-top: var(--gutter);
	}

	header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--gap);
		padding: var(--panel-title-padding);
		background: var(--primary);
		color: var(--primary-text);
	}

	h2 {
		margin: 0;
		font-size: var(--panel-title-size);
		font-weight: var(--title-weight);
		line-height: var(--title-leading);
		letter-spacing: var(--title-tracking);
	}

	div {
		padding: var(--panel-padding);
	}
</style>
