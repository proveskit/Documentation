// What each build-guide step looks like, as one hash per step id. render_steps.mjs saves the
// hashes next to the renders, and build_printable.mjs --check compares them, so a render that
// no longer matches its step fails the check.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const viewerDir = fileURLToPath(new URL('../../docs/kit-viewer/', import.meta.url));
export const readGuide = () => JSON.parse(readFileSync(`${viewerDir}guide.json`, 'utf8'));

export const sceneHashes = (guide) => {
  const parts = JSON.parse(readFileSync(`${viewerDir}parts.json`, 'utf8'));
  // A step shows everything earlier steps added, so its hash chains on theirs.
  let built = createHash('sha256')
    .update(readFileSync(`${viewerDir}kit.glb`))
    .update(JSON.stringify(parts.map(({ id, nodes, explode }) => [id, nodes, explode])))
    .digest('hex');
  return Object.fromEntries(guide.map(({ id, add, remove, focus, pose, view, marks }) => {
    built = createHash('sha256').update(JSON.stringify([built, add, remove])).digest('hex');
    return [id, createHash('sha256').update(JSON.stringify([built, focus, pose, view, marks])).digest('hex').slice(0, 16)];
  }));
};
