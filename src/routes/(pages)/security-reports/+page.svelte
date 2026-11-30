<script lang="ts">
	import Reports from '#lib/Reports.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<Reports reports={data.reports} />
