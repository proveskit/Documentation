// Renders one picture per build-guide step into docs/kit-viewer/print/ for the printable guide.
// Playwright is not a dependency of these tools, so name an installed copy if it is elsewhere.
// The viewer loads three.js from a CDN, so this needs network access.
//
//   npm run render-steps -- [/path/to/node_modules/playwright]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname } from 'node:path';
import { readGuide, sceneHashes, viewerDir } from './guide_scenes.mjs';

const { chromium } = createRequire(import.meta.url)(process.argv[2] ?? 'playwright');

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.glb': 'model/gltf-binary' };
const server = createServer((req, res) => {
  try {
    const path = new URL(req.url, 'http://local').pathname.slice(1);
    const body = readFileSync(new URL(path, `file://${viewerDir}`));
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const url = `http://127.0.0.1:${server.address().port}/viewer.html`;

const guide = readGuide();
const outDir = `${viewerDir}print/`;
mkdirSync(outDir, { recursive: true });
// Headless Chromium draws WebGL on the CPU unless told otherwise, which is several times slower.
const browser = await chromium.launch({ args: process.platform === 'darwin' ? ['--use-angle=metal'] : [] });
// Reduced motion makes every animation land on its first frame.
const page = await browser.newPage({ viewport: { width: 640, height: 520 }, deviceScaleFactor: 2, colorScheme: 'light', reducedMotion: 'reduce' });
await page.route('**/viewer.css', async (route) => {
  const response = await route.fetch();
  const body = `${await response.text()}\n:root { --bg: #fff !important; }\n.toolbar, .parts, .guide, .bubble { display: none !important; }\n.mark.approx .mark-label { font-size: 17px; max-width: 220px; }`;
  await route.fulfill({ response, body });
});
await page.goto(url);
await page.waitForFunction(() => window.kitViewer);
for (const [i, { id }] of guide.entries()) {
  await page.evaluate((n) => window.kitViewer.goTo(n), i);
  await page.waitForTimeout(200);
  // The viewer leaves room to orbit. Paper needs none, so move in.
  await page.evaluate(() => window.kitViewer.camera.position.lerp(window.kitViewer.controls.target, 0.15));
  await page.waitForTimeout(200);
  await page.screenshot({ path: `${outDir}${id}.jpg`, type: 'jpeg', quality: 80 });
  console.log(`rendered ${id}`);
}
await browser.close();
server.close();
writeFileSync(`${outDir}scenes.json`, `${JSON.stringify(sceneHashes(guide), null, 2)}\n`);
