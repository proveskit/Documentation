// Fails when docs/kit-viewer/parts.json names a node that kit.glb lacks,
// when two parts claim the same node, when a guide.json step is incomplete or
// names a part, node or figure that does not exist, or when a docs page links
// to a guide step that does not exist. The M2.5 torque limit must sit on every M2.5 fastener
// and nowhere else, because no source gives it for any other size.
//
//   node check_kit_parts.mjs [kit.glb] [parts.json] [guide.json]
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const [
  glbPath = here('../../docs/kit-viewer/kit.glb'),
  partsPath = here('../../docs/kit-viewer/parts.json'),
  guidePath = here('../../docs/kit-viewer/guide.json'),
] = process.argv.slice(2);

const glb = readFileSync(glbPath);
if (glb.readUInt32LE(0) !== 0x46546c67) throw new Error(`${glbPath} is not a GLB`);
const jsonLength = glb.readUInt32LE(12);
const gltf = JSON.parse(glb.subarray(20, 20 + jsonLength).toString('utf8'));
const nodeNames = new Set(gltf.nodes.map((n) => n.name));

const parts = JSON.parse(readFileSync(partsPath, 'utf8'));
const errors = [];
const owner = new Map();
const ids = new Set();
for (const part of parts) {
  if (ids.has(part.id)) errors.push(`duplicate part id "${part.id}"`);
  ids.add(part.id);
  if (!part.nodes?.length) errors.push(`${part.id}: no nodes`);
  for (const node of part.nodes ?? []) {
    if (!nodeNames.has(node)) errors.push(`${part.id}: node "${node}" not in ${glbPath}`);
    if (owner.has(node)) errors.push(`${part.id}: node "${node}" already claimed by ${owner.get(node)}`);
    owner.set(node, part.id);
  }
}

const guide = JSON.parse(readFileSync(guidePath, 'utf8'));
const M25_TORQUE = '0.59 N·m (5.22 in-lb) max';
const guideDir = dirname(guidePath);
const stepIds = new Set();
guide.forEach((step, i) => {
  const where = `guide step ${i + 1}`;
  for (const key of ['id', 'phase', 'title', 'do', 'check']) {
    if (!step[key]?.length) errors.push(`${where}: needs ${key}`);
  }
  if (stepIds.has(step.id)) errors.push(`${where}: duplicate step id "${step.id}"`);
  stepIds.add(step.id);
  for (const f of step.fasteners ?? []) {
    if (!f.name || !f.size || !f.qty || !f.where) errors.push(`${where}: fastener "${f.name}" needs name, size, qty and where; write TBD (Michael) for an unknown`);
    const m25 = /^M2\.5(x\d+)?$/.test(f.size);
    if (m25 !== (f.torque === M25_TORQUE)) errors.push(`${where}: "${f.name}" is ${f.size}, so its torque must ${m25 ? 'be' : 'not be'} "${M25_TORQUE}"`);
  }
  const stray = JSON.stringify({ ...step, fasteners: step.fasteners?.map(({ torque, ...f }) => f) });
  if (stray.includes('0.59')) errors.push(`${where}: 0.59 N·m appears outside a fastener torque; put it on the M2.5 fastener rows only`);
  for (const w of step.warnings ?? []) {
    if (!['warning', 'caution'].includes(w.level) || !w.text) errors.push(`${where}: a warning needs text and a level of warning or caution`);
  }
  for (const r of step.table?.rows ?? []) {
    if (r.length !== step.table.columns.length) errors.push(`${where}: table row "${r[0]}" does not match its columns`);
  }
  for (const f of step.figures ?? []) {
    if (!f.kind || !f.caption || !existsSync(join(guideDir, f.src))) errors.push(`${where}: figure "${f.src}" needs a kind, a caption and a file`);
  }
  if (!(step.focus ?? step.add)?.length) errors.push(`${where}: nothing to focus; give it add or focus`);
  const refs = [...(step.add ?? []), ...(step.remove ?? []), ...(step.focus ?? []), ...Object.keys(step.pose ?? {}), ...(step.marks ?? []).map((m) => m.on)];
  for (const ref of refs) {
    if (!ids.has(ref) && !nodeNames.has(ref)) errors.push(`${where}: "${ref}" is neither a part id nor a node`);
  }
  for (const [ref, v] of Object.entries(step.pose ?? {})) {
    if (typeof v !== 'number' && !(Array.isArray(v) && v.length === 3)) errors.push(`${where}: pose for "${ref}" must be a number or [x, y, z]`);
  }
  if (step.view && step.view.length !== 3) errors.push(`${where}: view must be [x, y, z]`);
});

let stepLinks = 0;
const docsDir = here('../../docs/');
for (const page of readdirSync(docsDir, { recursive: true }).filter((f) => f.endsWith('.md'))) {
  for (const [, step] of readFileSync(join(docsDir, page), 'utf8').matchAll(/viewer\.html\?step=([\w-]+)/g)) {
    stepLinks += 1;
    if (!stepIds.has(step) && !(Number(step) >= 1 && Number(step) <= guide.length)) errors.push(`${page}: links to unknown guide step "${step}"`);
  }
}

const unclaimed = gltf.nodes.filter((n) => n.mesh !== undefined && !owner.has(n.name)).map((n) => n.name);
console.log(`${guide.length} guide steps, ${stepLinks} docs links to them; ${parts.length} parts cover ${owner.size} of ${nodeNames.size} nodes; ${unclaimed.length} mesh nodes unannotated`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
