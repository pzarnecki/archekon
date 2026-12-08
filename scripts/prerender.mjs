import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrOutDir = path.join(distDir, '.ssr');

async function prerender() {
  await build({
    root: rootDir,
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: ssrOutDir,
      emptyOutDir: true,
    },
  });

  const entryPath = path.join(ssrOutDir, 'entry-server.js');
  const { render } = await import(pathToFileURL(entryPath).href);
  let appHtml = render();

  // Ensure hero entrance container is fully opaque in static HTML for no-JS crawlers & readers
  appHtml = appHtml.replace(/opacity:\s*0\.01;?/g, 'opacity:1;');
  // Normalize SSR asset URLs to relative ./assets/ so preload scanner works on both /archekon/ (GH Pages) and / (archekon.pl)
  appHtml = appHtml.replace(/(src|srcSet|srcset)="\/assets\//g, '$1="./assets/');

  const indexPath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(indexPath, 'utf8');
  const hydratedHtml = template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );

  fs.writeFileSync(indexPath, hydratedHtml, 'utf8');
  fs.rmSync(ssrOutDir, { recursive: true, force: true });

  // Also add .nojekyll so GitHub Pages serves everything cleanly
  fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

  console.log(`Prerendered static HTML into dist/index.html (${Buffer.byteLength(hydratedHtml)} bytes).`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
