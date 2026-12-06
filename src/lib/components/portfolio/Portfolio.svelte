<script lang="ts">
	import Nav from './Nav.svelte';
	import Hero from './Hero.svelte';
	import Experience from './Experience.svelte';
	import Writing from './Writing.svelte';
	import Contacts from './Contacts.svelte';
	import Footer from './Footer.svelte';
</script>

<div class="page">
	<Nav />
	<Hero />
	<Experience />
	<Writing />
	<Contacts />
	<Footer />
</div>

<style>
	.page {
		min-height: 100vh;
		background: var(--c-bg);
		color: var(--c-txt);
		font-family: 'Space Grotesk', sans-serif;
		transition:
			background 0.25s ease,
			color 0.25s ease;
	}
</style>
