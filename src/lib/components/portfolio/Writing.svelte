<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { getArticles } from '$lib/portfolio/content';

	const articles = getArticles();
</script>

<section id="writing" class="section">
	<div class="wrap">
		<div class="cmd">{m.write_cmd()}</div>
		<div class="divider"></div>

		{#each articles as art (art.title)}
			<div class="row">
				<span class="year">{art.year}</span>
				<span class="platform">{art.platform}</span>
				<span class="title">{art.title}</span>
				<a href={art.link} target="_blank" rel="noopener noreferrer" class="read">{m.write_read()}</a>
			</div>
		{/each}
	</div>
</section>

<style>
	.section {
		padding: 80px 0;
		background: var(--c-sur);
	}

	.cmd {
		font-family: 'JetBrains Mono', monospace;
		font-size: 14px;
		color: var(--c-grn);
		margin-bottom: 6px;
	}

	.divider {
		height: 1px;
		background: var(--c-bdr);
		margin-bottom: 48px;
	}

	.row {
		display: flex;
		align-items: baseline;
		gap: 16px;
		padding: 16px 10px;
		margin: 0 -10px;
		border-bottom: 1px solid var(--c-bdr);
		flex-wrap: wrap;
	}

	.row:hover {
		background: var(--c-ele);
	}

	.year {
		font-family: 'JetBrains Mono', monospace;
		font-size: 12px;
		color: var(--c-dim);
		flex-shrink: 0;
		width: 36px;
	}

	.platform {
		font-family: 'JetBrains Mono', monospace;
		font-size: 11px;
		color: var(--c-mut);
		padding: 2px 8px;
		border: 1px solid var(--c-bdr);
		flex-shrink: 0;
		white-space: nowrap;
	}

	.title {
		font-size: 15px;
		color: var(--c-txt);
		flex: 1;
		min-width: 160px;
		line-height: 1.4;
	}

	.read {
		font-family: 'JetBrains Mono', monospace;
		font-size: 12px;
		color: var(--c-grn);
		flex-shrink: 0;
	}

	.read:hover {
		opacity: 0.7;
	}
</style>
