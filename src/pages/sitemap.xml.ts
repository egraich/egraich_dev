import type { APIRoute } from 'astro';

const SITE = 'https://egraich.dev';
const today = new Date().toISOString().slice(0, 10);

const pairs = [
  { en: '/', ru: '/ru/', changefreq: 'weekly', priorityEn: '1.0', priorityRu: '0.9' },
  { en: '/certs/', ru: '/ru/certs/', changefreq: 'monthly', priorityEn: '0.8', priorityRu: '0.7' },
  { en: '/links/', ru: '/ru/links/', changefreq: 'monthly', priorityEn: '0.7', priorityRu: '0.6' }
];

export const GET: APIRoute = () => {
  const urls = pairs.flatMap((p) => {
    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${p.en}" />`,
      `    <xhtml:link rel="alternate" hreflang="ru" href="${SITE}${p.ru}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${p.en}" />`
    ].join('\n');

    return [
      `  <url>\n    <loc>${SITE}${p.en}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priorityEn}</priority>\n${alternates}\n  </url>`,
      `  <url>\n    <loc>${SITE}${p.ru}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priorityRu}</priority>\n${alternates}\n  </url>`
    ];
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
