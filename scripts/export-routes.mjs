// Zero-dependency build helper: derives prerender routes + sitemap from data/.
// Reads project slugs (src/app/data/projects.en.ts) and the canonical host
// (src/environments/environment.ts). Run: `node scripts/export-routes.mjs`.
// Outputs: prerender-routes.txt (build input) + public/sitemap.xml (deployed).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

const projectsSrc = readFileSync(`${ROOT}src/app/data/projects.en.ts`, 'utf8');
const slugs = [...new Set([...projectsSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]))];
if (slugs.length === 0) throw new Error('no project slugs found in data');

const envSrc = readFileSync(`${ROOT}src/environments/environment.ts`, 'utf8');
const siteUrl = envSrc.match(/siteUrl:\s*'([^']+)'/)?.[1];
if (!siteUrl) throw new Error('siteUrl not found in environment.ts');

const LANGS = ['pl', 'en', 'es'];
const pagePaths = {
  home: { pl: '/pl', en: '/en', es: '/es' },
  about: { pl: '/pl/o-mnie', en: '/en/about', es: '/es/sobre-mi' },
  portfolio: { pl: '/pl/portfolio', en: '/en/portfolio', es: '/es/portfolio' },
  contact: { pl: '/pl/kontakt', en: '/en/contact', es: '/es/contacto' },
};

const urls = [];
for (const lang of LANGS) {
  for (const page of Object.values(pagePaths)) urls.push(page[lang]);
  for (const slug of slugs) urls.push(`${pagePaths.portfolio[lang]}/${slug}`);
}

writeFileSync(`${ROOT}prerender-routes.txt`, `${urls.join('\n')}\n`);
console.log(`prerender-routes.txt: ${urls.length} routes`);

// lastmod: the date of the last commit that changed the content of each page,
// so search engines only see a page as updated when it really changed.
// Uncommitted changes count as today; without git history, today is used too.
const today = new Date().toISOString().slice(0, 10);

function lastModified(paths) {
  const git = (args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();
  try {
    if (git(['status', '--porcelain', '--', ...paths])) return today;
    return git(['log', '-1', '--format=%cs', '--', ...paths]) || today;
  } catch {
    return today;
  }
}

// Files that make up each page. Data files in other languages copy from the
// English one, so it is always included.
function sources(page, lang) {
  const data = (name) => [`src/app/data/${name}.${lang}.ts`, `src/app/data/${name}.en.ts`];
  const common = [`src/app/i18n/${lang}.json`, ...data('meta'), ...data('ui-copy')];
  const byPage = {
    home: ['src/app/features/home', ...data('profile'), ...data('projects'), ...data('skills')],
    about: ['src/app/features/about', ...data('profile'), ...data('skills')],
    portfolio: ['src/app/features/portfolio', ...data('projects')],
    contact: ['src/app/features/contact', ...data('contact')],
    project: ['src/app/features/project', ...data('projects'), 'public/projects'],
  };
  return [...common, ...byPage[page]];
}

const entries = [];
for (const lang of LANGS) {
  for (const [page, paths] of Object.entries(pagePaths)) {
    entries.push({ url: paths[lang], lastmod: lastModified(sources(page, lang)) });
  }
  const projectDate = lastModified(sources('project', lang));
  for (const slug of slugs) {
    entries.push({ url: `${pagePaths.portfolio[lang]}/${slug}`, lastmod: projectDate });
  }
}

const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  entries.map((e) => `  <url><loc>${siteUrl}${e.url}</loc><lastmod>${e.lastmod}</lastmod></url>`).join('\n') +
  `\n</urlset>\n`;
writeFileSync(`${ROOT}public/sitemap.xml`, sitemap);
console.log(`public/sitemap.xml: ${urls.length} urls`);
