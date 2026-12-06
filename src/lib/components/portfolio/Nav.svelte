<script lang="ts">
	import { page } from '$app/state';
	import { getLocale, locales, localizeHref } from '$lib/paraglide/runtime';
	import * as m from '$lib/paraglide/messages';
	import { isDark, toggleTheme } from '$lib/theme.svelte';

	const locale = $derived(getLocale());
	const otherLocale = $derived(locale === 'en' ? 'ru' : 'en');
	const langHref = $derived(localizeHref(page.url.pathname, { locale: otherLocale }));
</script>

<nav class="nav">
	<div class="inner">
		<a href="#hero" class="logo">veras@portfolio ~</a>

		<div class="links">
			<a href="#experience">{m.nav_exp()}</a>
			<a href="#writing">{m.nav_write()}</a>
			<a href="#contact">{m.nav_contact()}</a>
		</div>

		<div class="controls">
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
			<a href={langHref} class="lang-btn" data-sveltekit-reload>
				{otherLocale.toUpperCase()}
			</a>
			<button type="button" class="theme-btn" onclick={toggleTheme}>
				{isDark() ? '◑ light' : '◐ dark'}
			</button>
		</div>
	</div>
</nav>

<nav class="sr-only" aria-hidden="true">
	{#each locales as loc (loc)}
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a href={localizeHref('/', { locale: loc })}>{loc}</a>
	{/each}
</nav>

<style>
	.nav {
		position: sticky;
		top: 0;
		z-index: 100;
		background: var(--c-nav-bg);
		border-bottom: 1px solid var(--c-bdr);
		height: 48px;
		backdrop-filter: blur(12px);
	}

	.inner {
		max-width: 1100px;
		margin: 0 auto;
		padding: 0 var(--px);
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
	}

	.logo {
		font-family: 'JetBrains Mono', monospace;
		font-size: 13px;
		color: var(--c-grn);
		white-space: nowrap;
		flex-shrink: 0;
		letter-spacing: -0.01em;
	}

	.links {
		display: flex;
		align-items: center;
		gap: 28px;
		flex: 1;
		justify-content: center;
	}

	.links a {
		font-family: 'JetBrains Mono', monospace;
		font-size: 12px;
		color: var(--c-mut);
		letter-spacing: 0.04em;
		transition: color 0.15s;
	}

	.links a:hover {
		color: var(--c-txt);
	}

	.controls {
		display: flex;
		align-items: center;
		gap: 8px;
		flex-shrink: 0;
	}

	.lang-btn,
	.theme-btn {
		font-family: 'JetBrains Mono', monospace;
		font-size: 12px;
		background: transparent;
		border: 1px solid var(--c-bdr);
		padding: 3px 10px;
	}

	.lang-btn {
		color: var(--c-grn);
		letter-spacing: 0.05em;
	}

	.lang-btn:hover {
		border-color: var(--c-grn);
	}

	.theme-btn {
		color: var(--c-mut);
	}

	.theme-btn:hover {
		border-color: var(--c-mut);
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}

	@media (max-width: 767px) {
		.links {
			display: none;
		}
	}
</style>
