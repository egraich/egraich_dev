import projects from '../data/projects.json';
import links from '../data/links.json';
import certs from '../data/certs.json';
import { copy, type Lang } from '../data/i18n';

const SITE = 'https://egraich.dev';

export function buildSameAs(): string[] {
  return links
    .filter((l) => ['github', 'linkedin', 'orcid', 'huggingface', 'youtube', 'x', 'habr', 'reddit', 'instagram', 'tiktok', 'twitch', 'threads'].includes(l.aliases[0] || l.slug) || ['gh', 'in', 'orcid', 'hf', 'yt', 'x', 'habr', 'rd', 'ig', 'tt', 'tv', 'threads'].includes(l.slug))
    .map((l) => l.target)
    .filter((t) => t.startsWith('https://'));
}

export function buildHomeJsonLd(lang: Lang) {
  const t = copy[lang];
  const personId = `${SITE}/#person`;
  const websiteId = `${SITE}/#website`;

  const softwareItems = projects.map((p, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    item: {
      '@type': 'SoftwareSourceCode',
      name: p[lang].title,
      description: p[lang].summary,
      codeRepository: p.links.github,
      url: p.links.github,
      programmingLanguage: p.tags.filter((tag) => ['C++', 'Python', 'C#'].includes(tag)),
      keywords: p.tags.join(', '),
      license: 'https://opensource.org/licenses/MIT',
      datePublished: p.date,
      author: { '@id': personId }
    }
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: 'Heorhi Babchuk',
        alternateName: 'egraich',
        url: SITE,
        image: `${SITE}/favicon-192.png`,
        jobTitle: t.hero.role,
        description: t.homeDesc,
        nationality: { '@type': 'Country', name: 'Belarus' },
        knowsLanguage: ['en', 'ru'],
        knowsAbout: [
          'Embedded Systems',
          'ESP32',
          'Arduino',
          'C++',
          'Python',
          '802.11 Beacon Frames',
          'Telegram Bots',
          'AI Integrations'
        ],
        sameAs: buildSameAs()
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: SITE,
        name: 'egraich.dev',
        inLanguage: lang,
        author: { '@id': personId }
      },
      {
        '@type': 'ProfilePage',
        url: lang === 'ru' ? `${SITE}/ru/` : `${SITE}/`,
        name: t.siteTitle,
        inLanguage: lang,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId }
      },
      {
        '@type': 'ItemList',
        name: t.projects.title,
        itemListElement: softwareItems
      },
      {
        '@type': 'ScholarlyArticle',
        name: 'WiFi-cafe Research Paper',
        author: { '@id': personId },
        url: `${SITE}/WiFi-cafe_Research_Paper_by_Heorhi_Babchuk.pdf`,
        encodingFormat: 'application/pdf',
        about: 'Order status broadcasting using IEEE 802.11 beacon frames on ESP32'
      }
    ]
  };
}

export function buildCertsJsonLd(lang: Lang) {
  const t = copy[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t.certsTitle,
    description: t.certsDesc,
    url: lang === 'ru' ? `${SITE}/ru/certs/` : `${SITE}/certs/`,
    inLanguage: lang,
    mainEntity: certs.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      name: c[lang].name,
      description: c[lang].desc,
      identifier: c.part,
      url: c.verifyUrl,
      recognizedBy: { '@type': 'Organization', name: c.issuer },
      credentialCategory: 'certificate'
    }))
  };
}

export function buildLlmsTxt(): string {
  const projectLines = projects
    .map((p) => `- [${p.en.title}](${SITE}/projects/${p.slug}.md): ${p.en.summary} (Tags: ${p.tags.join(', ')})`)
    .join('\n');

  const shortlinkLines = links
    .filter((l) => l.showInShortlinks)
    .map((l) => `- [egrai.ch/${l.slug}](https://egrai.ch/${l.slug}) -> ${l.target.startsWith('/') ? SITE + l.target : l.target} (${l.label.en})`)
    .join('\n');

  return `# egraich.dev

> Personal portfolio of Heorhi Babchuk (egraich) — hardware & software engineer from Belarus specializing in ESP32/Arduino (C++), 802.11 embedded systems, Python, Telegram bots, and AI integrations.

## Primary Pages (Clean Markdown & HTML)
- [Home (English, Markdown)](${SITE}/index.md): Bio, focus areas, projects, skills, and contacts.
- [Home (Russian, Markdown)](${SITE}/ru/index.md): Портфолио на русском языке.
- [Certificates (Markdown)](${SITE}/certs.md): Verified programs, Hack Club Stardance certificate (with NASA & AMD), and PDF link.
- [Ultra-Short Links Directory (Markdown)](${SITE}/links.md): All egrai.ch/* shortlinks and redirects.
- [HTML Home (EN)](${SITE}/): Interactive web portfolio.
- [HTML Home (RU)](${SITE}/ru/): Интерактивное портфолио на русском.

## Projects
${projectLines}

## Research & Verified Credentials
- [WiFi-cafe Research Paper (PDF)](${SITE}/WiFi-cafe_Research_Paper_by_Heorhi_Babchuk.pdf): Engineering paper on broadcasting café order queues via 802.11 beacon frames on ESP32.
- [Hack Club Stardance Certificate (PDF)](${SITE}/stardance-certificate-Y9M4N8.pdf): 36 hours verified work (Summer 2026 challenge with NASA & AMD).

## Ultra-Short Redirects (egrai.ch/*)
${shortlinkLines}

## Full Context
- [llms-full.txt](${SITE}/llms-full.txt): Complete concatenated portfolio, technical specs, bilingual summaries, and link index in a single file.
`;
}

export function buildHomeMd(lang: Lang): string {
  const t = copy[lang];
  const projectBlocks = projects
    .map((p) => {
      const loc = p[lang];
      const linksList = [`GitHub: ${p.links.github}`];
      if (p.links.paper) linksList.push(`Research Paper: ${SITE}${p.links.paper}`);
      return `### ${loc.title}\n- Category: ${p.category}\n- Tags: ${p.tags.join(', ')}\n- Date: ${p.date}\n- Summary: ${loc.summary}\n- Highlights:\n${loc.details.map((d) => `  - ${d}`).join('\n')}\n- Links: ${linksList.join(' | ')}`;
    })
    .join('\n\n');

  const skillsBlock = t.skills.groups
    .map((g) => `- **${g.title}**: ${g.items.join(', ')}`)
    .join('\n');

  const contactBlock = links
    .filter((l) => l.showInShortlinks && (l.group === 'contact' || l.group === 'dev'))
    .map((l) => `- ${l.label[lang]}: https://egrai.ch/${l.slug} (${l.target})`)
    .join('\n');

  return `# egraich.dev — ${t.hero.role}

> ${lang === 'en' ? t.homeDesc : t.homeDesc}

- Handle: egraich (Heorhi Babchuk)
- Location: Belarus
- Focus: ${t.hero.tag}
- Canonical URL: ${lang === 'ru' ? `${SITE}/ru/` : `${SITE}/`}

## ${t.about.title}
${lang === 'en'
    ? "Hardware & software developer from Belarus (born Oct 22, 2009). Started with Python and now focuses on Arduino/ESP32 engineering with C++, embedded systems, AI integrations, and Telegram bots."
    : 'Разработчик из Беларуси (род. 22.10.2009). Начинал с Python, сейчас фокусируюсь на разработке под Arduino/ESP32 на C++, встраиваемых системах, интеграциях ИИ и Telegram-ботах.'}

## ${t.projects.title}
${projectBlocks}

## ${t.skills.title}
${skillsBlock}

## ${t.contact.title}
${contactBlock}
`;
}

export function buildCertsMd(): string {
  const items = certs
    .map(
      (c) => `## ${c.en.name} (${c.part})
- Issued: ${c.issued} (${c.hours} hours verified)
- Issuer: ${c.issuer}
- Description (EN): ${c.en.desc}
- Description (RU): ${c.ru.desc}
- Verify URL: ${c.verifyUrl}
- PDF URL: ${SITE}/stardance-certificate-Y9M4N8.pdf`
    )
    .join('\n\n');

  return `# Certificates — egraich.dev

> Verified milestones from engineering programs and challenges.

${items}
`;
}

export function buildLinksMd(): string {
  const rows = links
    .filter((l) => l.group !== 'internal')
    .map((l) => `- \`egrai.ch/${l.slug}\` -> ${l.target.startsWith('/') ? SITE + l.target : l.target} — ${l.label.en} (${l.desc.en})`)
    .join('\n');

  return `# Ultra-Short Links (egrai.ch) — egraich.dev

> All public shortlinks and redirects managed by egraich.dev.

${rows}
`;
}

export function buildProjectMd(slug: string): string {
  const p = projects.find((item) => item.slug === slug);
  if (!p) return '';
  return `# ${p.en.title}

> ${p.en.summary}

- Repository: ${p.links.github}
- Category: ${p.category}
- Tags: ${p.tags.join(', ')}
- License: ${p.license}
- Date: ${p.date}
${p.links.paper ? `- Research Paper: ${SITE}/WiFi-cafe_Research_Paper_by_Heorhi_Babchuk.pdf\n` : ''}
## Highlights (EN)
${p.en.details.map((d) => `- ${d}`).join('\n')}

## Описание (RU)
${p.ru.summary}

${p.ru.details.map((d) => `- ${d}`).join('\n')}
`;
}

export function buildLlmsFullTxt(): string {
  const projectSections = projects.map((p) => buildProjectMd(p.slug)).join('\n---\n\n');
  return `${buildHomeMd('en')}
---

${buildHomeMd('ru')}
---

${projectSections}
---

${buildCertsMd()}
---

${buildLinksMd()}
`;
}
