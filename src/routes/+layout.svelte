<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { initTheme } from '$lib/theme.svelte';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { getLocale, locales, localizeHref } from '$lib/paraglide/runtime';
	import * as m from '$lib/paraglide/messages';

	let { children } = $props();

	const locale = $derived(getLocale());
	const title = $derived(m.meta_title());
	const description = $derived(m.meta_description());
	const canonicalUrl = $derived(page.url.href);

	onMount(() => {
		initTheme();
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonicalUrl} />

	{#each locales as loc (loc)}
		<link
			rel="alternate"
			hreflang={loc}
			href={new URL(localizeHref(page.url.pathname, { locale: loc }), page.url.origin).href}
		/>
	{/each}
	<link
		rel="alternate"
		hreflang="x-default"
		href={new URL(localizeHref(page.url.pathname, { locale: 'en' }), page.url.origin).href}
	/>

	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:locale" content={locale === 'ru' ? 'ru_RU' : 'en_US'} />
	{#if locale === 'en'}
		<meta property="og:locale:alternate" content="ru_RU" />
	{:else}
		<meta property="og:locale:alternate" content="en_US" />
	{/if}

	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />

	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Fraunces:opsz,wght@9..144,400;9..144,700&family=Space+Grotesk:wght@400;500;600&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

{@render children()}
