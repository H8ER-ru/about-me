<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { getExperience } from '$lib/portfolio/content';

	const entries = getExperience();
</script>

<section id="experience" class="section">
	<div class="wrap">
		<div class="cmd">{m.exp_cmd()}</div>
		<div class="divider"></div>

		{#each entries as entry (entry.company)}
			<div class="card accent-{entry.accent}">
				<div class="header">
					<div>
						{#if entry.companyUrl?.trim()}
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
							<a class="company" href={entry.companyUrl} target="_blank" rel="noreferrer">{entry.company}</a>
						{:else}
							<div class="company">{entry.company}</div>
						{/if}
						<div class="role">{entry.role}</div>
					</div>
					<div class="period">{entry.period}</div>
				</div>
				<div class="stack">{entry.stack}</div>
				{#if entry.context}
					<div class="context slashPrefix">{entry.context}</div>
				{/if}
				{#each entry.descriptions as desc (desc)}
					<div class="desc slashPrefix">{desc}</div>
				{/each}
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

	.card {
		margin-bottom: 24px;
		border-left: 3px solid var(--c-bdr);
		padding: 20px 24px;
		background: var(--c-bg);
		transition: border-color 0.2s;
	}

	.card.accent-grn {
		border-left-color: var(--c-grn);
	}

	.card.accent-grn:hover {
		border-left-color: var(--c-grn);
	}

	.card.accent-bdr-blu:hover {
		border-left-color: var(--c-blu);
	}

	.card.accent-bdr-mut:hover {
		border-left-color: var(--c-mut);
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		flex-wrap: wrap;
		gap: 8px;
		margin-bottom: 12px;
	}

	.company {
		font-size: 16px;
		font-weight: 600;
		color: var(--c-txt);
		margin-bottom: 5px;
		letter-spacing: -0.01em;
	}

	a.company {
		color: inherit;
		text-decoration: none;
	}

	a.company:hover {
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	.role {
		font-family: 'JetBrains Mono', monospace;
		font-size: 13px;
		color: var(--c-blu);
		letter-spacing: -0.01em;
	}

	.period {
		font-family: 'JetBrains Mono', monospace;
		font-size: 12px;
		color: var(--c-mut);
		padding: 3px 10px;
		border: 1px solid var(--c-bdr);
		white-space: nowrap;
	}

	.stack {
		font-family: 'JetBrains Mono', monospace;
		font-size: 12px;
		color: var(--c-amb);
		margin-bottom: 12px;
		line-height: 1.6;
	}

	.context {
		font-family: 'JetBrains Mono', monospace;
		font-size: 13px;
		color: var(--c-txt);
		opacity: 0.75;
		line-height: 1.7;
		margin-bottom: 12px;
	}

	.desc {
		font-family: 'JetBrains Mono', monospace;
		font-size: 13px;
		color: var(--c-mut);
		line-height: 1.7;
	}

	.desc + .desc {
		margin-top: 4px;
	}
</style>
