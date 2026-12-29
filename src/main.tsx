import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/fraunces/standard.css';
import '@fontsource-variable/fraunces/standard-italic.css';
import { getProjectBySlug, projectPath, sitePath } from './data/portfolio';
import './index.css';
import './home.css';
import '@fontsource/anton/latin-400.css';
import './passport.css';
import './projects.css';
import './exhibits.css';

// Keep previously shared fragment URLs working after moving to static project pages.
function redirectLegacyLink() {
  const legacy = location.hash.match(/^#\/projects\/([^/]+)\/?$/);
  if (legacy) {
    const project = getProjectBySlug(legacy[1]);
    location.replace(project ? projectPath(project.slug) : sitePath('') + '#projects');
  } else if (location.hash === '#about') location.replace(sitePath('') + '#education');
}
redirectLegacyLink();
window.addEventListener('hashchange', redirectLegacyLink);

const basePath = import.meta.env.BASE_URL;
const pagePath = location.pathname.startsWith(basePath)
  ? '/' + location.pathname.slice(basePath.length)
  : location.pathname;
const slug = pagePath.match(/^\/projects\/([^/]+)(?:\/(?:index\.html)?)?$/)?.[1];
const project = slug ? getProjectBySlug(slug) : undefined;
if (project && slug !== project.slug) location.replace(projectPath(project.slug));
const app = (
  <StrictMode>
    <App project={project} />
  </StrictMode>
);
const root = document.getElementById('root')!;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
