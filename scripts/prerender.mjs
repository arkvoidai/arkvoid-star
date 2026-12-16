import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrOutDir = path.join(rootDir, '.ssr-cache');

const ROUTES = [
  '/',
  '/world',
  '/engine',
  '/platform',
  '/research',
  '/roadmap',
  '/invest',
  '/faq',
  '/waitlist',
  '/privacy',
  '/terms',
  '/notices',
];

function stripDefaultHeadTags(template) {
  return template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>\s*/i, '')
    .replace(/<meta\s+name="theme-color"[\s\S]*?\/>\s*/i, '')
    .replace(/<link\s+rel="canonical"[\s\S]*?\/>\s*/i, '')
    .replace(/<meta\s+property="og:[^"]*"[\s\S]*?\/>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]*"[\s\S]*?\/>\s*/gi, '');
}

async function run() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html missing. Run vite build first.');
  }

  const baseTemplate = fs.readFileSync(indexHtmlPath, 'utf8');
  const cleanTemplate = stripDefaultHeadTags(baseTemplate);

  // Build SSR bundle cleanly with Vite
  fs.rmSync(ssrOutDir, { recursive: true, force: true });
  execFileSync(
    'npx',
    ['vite', 'build', '--ssr', 'src/entry-server.tsx', '--outDir', '.ssr-cache'],
    { cwd: rootDir, stdio: 'inherit' },
  );

  const entryPath = path.join(ssrOutDir, 'entry-server.js');
  const { renderRoute } = await import(pathToFileURL(entryPath).href);

  for (const route of ROUTES) {
    const { html, headTags } = await renderRoute(route);

    let outHtml = cleanTemplate.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    if (headTags) {
      outHtml = outHtml.replace('</head>', `    ${headTags}\n  </head>`);
    }

    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, outHtml, 'utf8');
    console.log(`[prerender] ${route} -> ${path.relative(rootDir, outPath)}`);
  }

  fs.rmSync(ssrOutDir, { recursive: true, force: true });
  console.log(`[prerender] Statically prerendered ${ROUTES.length} routes.`);
}

run().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
