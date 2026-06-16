<script lang="ts">
	import * as m from '$lib/paraglide/messages';

	const contacts: Array<{
		key: string;
		label: string;
		href: string;
		text: string;
	}> = [
		{
			key: 'email',
			label: 'email',
			href: 'mailto:nik.veras2001@gmail.com',
			text: 'nik.veras2001@gmail.com'
		},
		{
			key: 'telegram',
			label: 'telegram',
			href: 'https://t.me/H8err',
			text: '@H8err'
		},
		{
			key: 'github',
			label: 'github',
			href: 'https://github.com/H8ER-ru',
			text: 'https://github.com/H8ER-ru'
		},
		{
			key: 'linkedin',
			label: 'linkedin',
			href: 'https://www.linkedin.com/in/nikita-veras-h8er/',
			text: 'https://www.linkedin.com/in/nikita-veras-h8er/'
		},
		{
			key: 'getmentor',
			label: 'getmentor',
			text: 'https://getmentor.dev/mentor/nikita-veras-2968',
			href: 'https://getmentor.dev/mentor/nikita-veras-2968'
		},
		{
			key: 'habr',
			label: 'habr',
			href: 'https://habr.com/ru/users/nikveras/',
			text: 'https://habr.com/ru/users/nikveras/'
		}
	];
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
