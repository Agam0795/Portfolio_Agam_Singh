import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const escape = (text) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
// The public project URL is the default. Set SITE_URL when deploying on a custom domain.
const pagesBuild = process.env.GITHUB_PAGES === 'true';
const origin = pagesBuild ? 'https://agam0795.github.io/Portfolio_Agam_Singh' : new URL(process.env.SITE_URL || 'https://portfolio-agam-singh.vercel.app').origin;
const server = await createServer({
  base: pagesBuild ? '/Portfolio_Agam_Singh/' : '/',
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
});
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const { PROJECTS, PROFILE, SOCIAL_LINKS, SKILL_CATEGORIES, projectPath, audioAliases } =
    await server.ssrLoadModule('/src/data/portfolio.ts');
  const template = await readFile('dist/index.html', 'utf8');
  const mount = '<div id="root"></div>';
  if (!template.includes(mount)) throw Error('Missing app root');
  const pages = [];
  const author = {
    '@type': 'Person',
    '@id': origin + '/#agam',
    name: PROFILE.name,
    jobTitle: PROFILE.titleLine,
    url: origin + '/',
    sameAs: SOCIAL_LINKS.filter((link) => ['github', 'linkedin'].includes(link.id)).map(
      (link) => link.href,
    ),
    knowsAbout: SKILL_CATEGORIES.flatMap((group) => group.skills),
  };
  for (const project of [undefined, ...PROJECTS]) {
    const folder = 'dist/' + (project ? 'projects/' + project.slug + '/' : '');
    const markup = renderToString(createElement(App, { project }));
    let html = template.replace(mount, () => '<div id="root">' + markup + '</div>');
    if (project) {
      const title = escape(project.title + ' | Agam Singh');
      html = html
        .replace(/<title>.*?<\/title>/, () => '<title>' + title + '</title>')
        .replace(/(property="og:title"\s+content=")[^"]+"/, (_, start) => start + title + '"')
        .replace(
          /((?:name="description"|property="og:description")\s+content=")[^"]+"/g,
          (_, start) => start + escape(project.tagline) + '"',
        )
        .replace(/<link[^>]+as="image"[^>]*>/g, '');
    }
    const url = origin + folder.slice(4);
    pages.push(url);
    const schema = project
      ? {
          '@type': 'CreativeWork',
          url,
          author,
          name: project.title,
          description: project.tagline,
          keywords: project.stack,
        }
      : { '@type': 'ProfilePage', url, mainEntity: author };
    const json = JSON.stringify({ '@context': 'https://schema.org', ...schema }).replaceAll(
      '<',
      '\\u003c',
    );
    const meta = [
      '<link rel="canonical" href="' + escape(url) + '">',
      '<meta property="og:url" content="' + escape(url) + '">',
      '<meta property="og:image" content="' + escape(origin) + '/agra-1536.webp">',
      '<meta property="og:image:alt" content="An illustrated developer’s desk in Agra">',
      '<meta name="twitter:card" content="summary_large_image">',
      '<script type="application/ld+json">' + json + '</script>',
    ];
    html = html.replace('</head>', () => meta.join('\n') + '\n</head>');
    await mkdir(folder, { recursive: true });
    await writeFile(folder + 'index.html', html);
  }
  await writeFile(
    'dist/sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      pages.map((url) => '<url><loc>' + escape(url) + '</loc></url>').join('\n') +
      '\n</urlset>',
  );
  await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
  const audioPath = projectPath('intelligent-audio-separation');
  for (const slug of audioAliases) {
    const folder = 'dist/projects/' + slug + '/';
    await mkdir(folder, { recursive: true });
    await writeFile(
      folder + 'index.html',
      '<!doctype html><html lang="en"><meta charset="utf-8"><link rel="icon" href="../../as.svg"><meta http-equiv="refresh" content="0;url=' +
        audioPath +
        '"><title>Audio Engineering</title><a href="' +
        audioPath +
        '">Audio Engineering</a></html>',
    );
  }
  console.log('Generated home and ' + PROJECTS.length + ' project pages.');
} finally {
  await server.close();
}
