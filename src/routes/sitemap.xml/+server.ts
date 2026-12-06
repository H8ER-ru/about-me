import { locales, localizeHref } from '$lib/paraglide/runtime';
import type { RequestHandler } from './$types';

const PATHS = ['/'];

export const GET: RequestHandler = ({ url }) => {
	const origin = url.origin;
	const absolute = (locale: (typeof locales)[number], path: string) =>
		new URL(localizeHref(path, { locale }), origin).href;

	const entries = PATHS.flatMap((path) =>
		locales.map((locale) => ({
			loc: absolute(locale, path),
			alternates: [
				...locales.map((altLocale) => ({ hreflang: altLocale, href: absolute(altLocale, path) })),
				{ hreflang: 'x-default', href: absolute('en', path) }
			]
		}))
	);

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries
	.map(
		(entry) => `	<url>
		<loc>${entry.loc}</loc>
${entry.alternates.map((alt) => `\t\t<xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`).join('\n')}
	</url>`
	)
	.join('\n')}
</urlset>
`;

	return new Response(body, {
		headers: { 'Content-Type': 'application/xml' }
	});
};
