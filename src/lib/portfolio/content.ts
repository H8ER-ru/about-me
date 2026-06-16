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

export function getExperience(): ExperienceEntry[] {
	return [
		{
			company: m.exp1_company(),
			companyUrl: m.exp1_company_url(),
			role: m.exp1_role(),
			period: m.exp1_period(),
			context: m.exp1_context(),
			stack: 'Nuxt · Vue · Vitest · Vue Test Utils · TypeScript · TanStack · Turborepo · pnpm',
			descriptions: collectDescriptions(
				m.exp1_desc1(),
				m.exp1_desc2(),
				m.exp1_desc3(),
				m.exp1_desc4(),
				m.exp1_desc5(),
				m.exp1_desc6()
			),
			accent: 'grn'
		},
		{
			company: m.exp2_company(),
			companyUrl: m.exp2_company_url(),
			role: m.exp2_role(),
			period: m.exp2_period(),
			context: m.exp2_context(),
			stack: 'React · Redux · RTL · Nest.js · TypeScript · Vite · GraphQL',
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
			stack: 'Vue 3 · TypeScript · GraphQL · Lerna · Vite · OpenLayers · Vitest',
			descriptions: collectDescriptions(
				m.exp3_desc1(),
				m.exp3_desc2(),
				m.exp3_desc3(),
				m.exp3_desc4(),
				m.exp3_desc5()
			),
			accent: 'bdr-mut'
		},
		{
			company: m.exp4_company(),
			companyUrl: m.exp4_company_url(),
			role: m.exp4_role(),
			period: m.exp4_period(),
			context: m.exp4_context(),
			stack: 'Vue 2 · Nuxt · React · Next.js · Webpack · Gulp · TypeScript',
			descriptions: collectDescriptions(
				m.exp4_desc1(),
				m.exp4_desc2(),
				m.exp4_desc3(),
				m.exp4_desc4(),
				m.exp4_desc5(),
				m.exp4_desc6()
			),
			accent: 'bdr-blu'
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
