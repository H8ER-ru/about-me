<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { getContacts } from '$lib/portfolio/content';

	const contacts = getContacts();
</script>

<section id="contact" class="section">
	<div class="wrap">
		<div class="cmd">{m.contact_cmd()}</div>
		<div class="divider"></div>
		<div class="avail slashPrefix">{m.contact_avail()}</div>

		<div class="contacts">
			{#each contacts as contact (contact.key)}
				<div class="contactRow">
					<div class="contactLeft" aria-hidden="true">
						<span class="contactLabel">{contact.label}</span>
						<span class="contactArrow">→</span>
					</div>
					<a href={contact.href} target="_blank" rel="noopener noreferrer">{contact.text}</a>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.section {
		padding: 80px 0;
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
		margin-bottom: 28px;
	}

	.avail {
		font-family: 'JetBrains Mono', monospace;
		font-size: 12px;
		color: var(--c-mut);
		margin-bottom: 28px;
	}

	.contacts {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}

	.contactRow {
		font-family: 'JetBrains Mono', monospace;
		font-size: 14px;
		color: var(--c-txt);
		display: grid;
		grid-template-columns: minmax(12ch, 12ch) 1fr;
		column-gap: 18px;
		align-items: baseline;
	}

	.contactLeft {
		display: flex;
		justify-content: space-between;
		gap: 10px;
		min-width: 12ch;
	}

	.contactRow a {
		color: var(--c-amb);
		overflow-wrap: anywhere;
	}

	.contactRow a:hover {
		opacity: 0.8;
	}
</style>
