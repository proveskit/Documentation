// Renders one picture per build-guide step into docs/kit-viewer/print/ for the printable guide.
// Playwright is not a dependency of these tools, so name an installed copy if it is elsewhere.
//
//   python3 -m http.server 8810 --directory ../../docs &
//   node render_steps.mjs http://localhost:8810/kit-viewer/viewer.html [/path/to/node_modules/playwright]
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { readGuide, sceneHashes, viewerDir } from './guide_scenes.mjs';

const [url, playwright = 'playwright'] = process.argv.slice(2);
if (!url) throw new Error('usage: node render_steps.mjs <viewer.html URL> [playwright path]');
const { chromium } = createRequire(import.meta.url)(playwright);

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
writeFileSync(`${outDir}scenes.json`, `${JSON.stringify(sceneHashes(guide), null, 2)}\n`);
