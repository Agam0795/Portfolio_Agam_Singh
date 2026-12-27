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
const server = await createServer({
  base: process.env.GITHUB_PAGES === 'true' ? '/Portfolio_Agam_Singh/' : '/',
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
});
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const { PROJECTS } = await server.ssrLoadModule('/src/data/portfolio.ts');
  const template = await readFile('dist/index.html', 'utf8');
  const mount = '<div id="root"></div>';
  if (!template.includes(mount)) throw Error('Missing app root');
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
        .replace(/<link rel="preload" as="image" href="[^"]*agra-studio\.webp"\s*\/?>/, '');
    }
    await mkdir(folder, { recursive: true });
    await writeFile(folder + 'index.html', html);
  }
  console.log('Generated home and ' + PROJECTS.length + ' project pages.');
} finally {
  await server.close();
}
