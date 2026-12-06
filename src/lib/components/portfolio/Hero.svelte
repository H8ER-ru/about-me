<script lang="ts">
	import * as m from '$lib/paraglide/messages';
</script>

<section id="hero" class="hero">
	<div class="inner">
		<div class="text">
			<div class="prompt">{m.prompt()} {m.cmd1()}</div>
			<h1 class="name">{m.name()}</h1>
			<div class="role slashPrefix">{m.role()}</div>
			<div class="cmd">{m.cmd2()}</div>
			<div class="bio bio-txt">{m.bio1()}</div>
			<div class="bio slashPrefix">{m.bio2()}</div>
			{#if m.bio4() !== ''}
				<div class="bio slashPrefix">{m.bio3()}</div>
				<div class="bio bio-last slashPrefix">{m.bio4()}</div>
			{:else}
				<div class="bio bio-last slashPrefix">{m.bio3()}</div>
			{/if}
			<div class="cursor-line">
				$ <span class="cursor"></span>
			</div>
		</div>

		<div class="photo-col">
			<div class="photo-frame">
				<img
					class="photo-img"
					src="/me.jpg"
					alt="Portrait of me"
					width="320"
					height="320"
					fetchpriority="high"
				/>

				<div class="photo-caption">// me.jpg</div>
			</div>
		</div>
	</div>
</section>

<style>
	.hero {
		min-height: calc(100vh - 48px);
		display: flex;
		align-items: center;
		padding: 60px 0;
		animation: fadeUp 0.5s ease both;
	}

	.inner {
		max-width: 1100px;
		margin: 0 auto;
		padding: 0 var(--px);
		width: 100%;
		display: grid;
		grid-template-columns: 3fr 2fr;
		gap: 72px;
		align-items: center;
	}

	.prompt {
		font-family: 'JetBrains Mono', monospace;
		font-size: 13px;
		color: var(--c-grn);
		margin-bottom: 12px;
		opacity: 0.9;
		letter-spacing: -0.01em;
	}

	.name {
		font-family: 'Fraunces', serif;
		font-size: 72px;
		font-weight: 700;
		line-height: 1.03;
		letter-spacing: -0.03em;
		color: var(--c-txt);
		margin-bottom: 16px;
		text-wrap: balance;
	}

	.role {
		font-family: 'JetBrains Mono', monospace;
		font-size: 13px;
		color: var(--c-mut);
		margin-bottom: 36px;
		line-height: 1.5;
		letter-spacing: -0.01em;
	}

	.cmd {
		font-family: 'JetBrains Mono', monospace;
		font-size: 13px;
		color: var(--c-grn);
		margin-bottom: 12px;
		letter-spacing: -0.01em;
	}

	.bio {
		font-family: 'JetBrains Mono', monospace;
		font-size: 13px;
		color: var(--c-mut);
		line-height: 1.8;
		margin-bottom: 4px;
	}

	.bio-txt {
		color: var(--c-txt);
	}

	.bio-last {
		margin-bottom: 24px;
	}

	.cursor-line {
		font-family: 'JetBrains Mono', monospace;
		font-size: 13px;
		color: var(--c-grn);
	}

	.cursor {
		display: inline-block;
		width: 9px;
		height: 15px;
		background: var(--c-grn);
		vertical-align: -2px;
		animation: blink 1s step-end infinite;
	}

	.photo-col {
		display: flex;
		justify-content: center;
	}

	.photo-frame {
		width: 100%;
		max-width: 320px;
		aspect-ratio: 1 / 1;
		border: 1px solid var(--c-bdr);
		position: relative;
		overflow: hidden;
		background: repeating-linear-gradient(
			45deg,
			var(--c-bdr) 0px,
			var(--c-bdr) 1px,
			transparent 1px,
			transparent 12px
		);
	}

	.photo-img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.photo-caption {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		padding: 8px 12px;
		font-family: 'JetBrains Mono', monospace;
		font-size: 12px;
		font-weight: 500;
		color: var(--c-dim);
		border-top: 1px solid var(--c-bdr);
	}

	@media (max-width: 767px) {
		.inner {
			display: flex;
			flex-direction: column;
			gap: 40px;
		}

		.name {
			font-size: 44px;
		}

		.photo-col {
			margin-top: 8px;
		}

		.photo-frame {
			max-width: 240px;
		}
	}
</style>
