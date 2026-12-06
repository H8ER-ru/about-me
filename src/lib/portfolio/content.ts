import * as m from '$lib/paraglide/messages';

export type AccentVariant = 'grn' | 'bdr-blu' | 'bdr-mut';

export interface ExperienceEntry {
	company: string;
	companyUrl?: string;
	role: string;
	period: string;
	context: string;
	stack: string;
	descriptions: string[];
	accent: AccentVariant;
}

function collectDescriptions(...descs: string[]): string[] {
	return descs.filter(Boolean);
}

export interface ArticleEntry {
	year: string;
	title: string;
	platform: string;
	link: string;
}

export interface ContactEntry {
	key: string;
	label: string;
	href: string;
	text: string;
}

export function getContacts(): ContactEntry[] {
	return [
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
}

export function getExperience(): ExperienceEntry[] {
	return [
		{
			company: m.exp1_company(),
			companyUrl: m.exp1_company_url(),
			role: m.exp1_role(),
			period: m.exp1_period(),
			context: m.exp1_context(),
			stack:
				'TypeScript · Node.js · NestJS · PostgreSQL · TypeORM · Redis · Elasticsearch · RabbitMQ · Docker · OpenAPI · React · Next.js · Vue · Nuxt · TanStack Query · PrimeVue · Vite',
			descriptions: collectDescriptions(
				m.exp1_desc1(),
				m.exp1_desc2(),
				m.exp1_desc3(),
				m.exp1_desc4(),
				m.exp1_desc5(),
				m.exp1_desc6(),
				m.exp1_desc7(),
				m.exp1_desc8()
			),
			accent: 'grn'
		},
		{
			company: m.exp2_company(),
			companyUrl: m.exp2_company_url(),
			role: m.exp2_role(),
			period: m.exp2_period(),
			context: m.exp2_context(),
			stack:
				'TypeScript · Node.js · Vue 3 · GraphQL · gRPC · RabbitMQ · Keycloak · OAuth2/OIDC · OpenLayers · Nx · Lerna · Vite · Vitest · Vue Test Utils',
			descriptions: collectDescriptions(
				m.exp2_desc1(),
				m.exp2_desc2(),
				m.exp2_desc3(),
				m.exp2_desc4(),
				m.exp2_desc5(),
				m.exp2_desc6()
			),
			accent: 'bdr-blu'
		},
		{
			company: m.exp3_company(),
			companyUrl: m.exp3_company_url(),
			role: m.exp3_role(),
			period: m.exp3_period(),
			context: m.exp3_context(),
			stack:
				'TypeScript · Node.js · NestJS · Express · PostgreSQL · WebSocket · Vue 2 · Nuxt · React · Next.js · Webpack · Twig',
			descriptions: collectDescriptions(
				m.exp3_desc1(),
				m.exp3_desc2(),
				m.exp3_desc3(),
				m.exp3_desc4(),
				m.exp3_desc5(),
				m.exp3_desc6()
			),
			accent: 'bdr-mut'
		}
	];
}

export function getArticles(): ArticleEntry[] {
	return [
		{
			year: '2026',
			title: m.art1_title(),
			platform: 'PiterJS',
			link: 'https://live.vkvideo.ru/piterjs/record/b42cfe0c-e8b8-45f1-8801-b002f32d8ec1?tab=video&tc=6317'
		},
		{
			year: '2026',
			title: m.art2_title(),
			platform: 'Habr',
			link: 'https://habr.com/ru/articles/977912'
		},
		{
			year: '2026',
			title: m.art3_title(),
			platform: 'Dev.to',
			link: 'https://dev.to/mrhamster888/zed-has-created-an-alternative-to-git-5edb'
		},
		{
			year: '2026',
			title: m.art4_title(),
			platform: 'LinkedIn',
			link: 'https://www.linkedin.com/feed/update/urn:li:activity:7463125202525151233/'
		}
	];
}
