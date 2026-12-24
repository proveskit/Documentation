// Generates docs/kit-viewer/printable.md from guide.json.
//
//   node build_printable.mjs           write the page
//   node build_printable.mjs --check   fail if the page or a step render no longer matches guide.json
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { readGuide, sceneHashes, viewerDir } from './guide_scenes.mjs';

const pagePath = `${viewerDir}printable.md`;
const guide = readGuide();
const TBD = 'TBD (Michael)';

const text = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('|', '\\|')
  .replaceAll(TBD, `<mark class="kg-tbd">${TBD}</mark>`);
// guide.json links by site URL. MkDocs checks links only when they name the source file.
const source = (href) => {
  const [path, anchor] = href.split('#');
  const base = path.replace(/\/$/, '');
  const file = [`${base}.md`, `${base}/index.md`].find((f) => existsSync(viewerDir + f));
  if (!file) throw new Error(`${href} is not a docs page`);
  return anchor ? `${file}#${anchor}` : file;
};
const cell = (c) => (c.href ? `[${text(c.text)}](${source(c.href)})` : text(c));
const row = (cells) => `| ${cells.join(' | ')} |`;
const table = (columns, rows) => [row(columns), row(columns.map(() => '---')), ...rows.map((r) => row(r.map(cell)))].join('\n');
const block = (className, ...body) => [`<div class="${className}" markdown>`, ...body, '</div>'].join('\n\n');
// Every open fact in a step, named so it reads alone. A mark only repeats one, so it is skipped.
const cellText = (c) => c.text ?? c;
const openItems = (step) => [...new Set([
  ...[...step.do, ...(step.tools ?? []), ...(step.warnings ?? []).map((w) => w.text), ...step.check].filter((t) => t.includes(TBD)),
  ...(step.fasteners ?? []).flatMap((f) => {
    const [kind, ...rest] = f.name.split(', ');
    return ['name', 'size', 'qty', 'torque'].filter((k) => f[k]?.includes(TBD))
      .map((k) => `${f.where}, ${kind.toLowerCase()}: ${k === 'name' ? rest.at(-1).replace(TBD, '').trim() : k}`);
  }),
  ...(step.table?.rows ?? []).flatMap((r) => r.flatMap((c, n) => (cellText(c).includes(TBD) ? [`${cellText(r[0])} ${step.table.columns[n].toLowerCase()}`] : []))),
])];

const stepSection = (step, i) => block('kg-step',
  `## ${i + 1}. ${text(step.title)} { #${step.id} }`,
  `<p class="kg-phase">${step.phase}${step.optional ? ' · Optional' : ''}</p>`,
  block('kg-pair',
    block('kg-view', `![3D view of step ${i + 1}](print/${step.id}.jpg)`, step.gap ? `<p class="kg-gap"><b>Not in the model:</b> ${text(step.gap)}</p>` : ''),
    block('kg-do',
      ...(step.warnings ?? []).map((w) => `<p class="kg-callout kg-${w.level}"><b>${w.level}</b> <span>${text(w.text)}</span></p>`),
      step.do.map((d, n) => `${n + 1}. ${text(d)}`).join('\n'))),
  block('kg-tables',
    step.tools ? block('kg-table', table(['Tools'], step.tools.map((t) => [t]))) : '',
    step.fasteners ? block('kg-table', table(['Fastener', 'Size', 'Qty', 'Torque', 'Where'], step.fasteners.map((f) => [f.name, f.size, f.qty, f.torque ?? '', f.where]))) : '',
    step.table ? block('kg-table', `**${text(step.table.caption)}**`, table(step.table.columns, step.table.rows)) : ''),
  step.figures ? block('kg-figures', ...step.figures.map((f) => block('kg-figure', `![${text(f.caption)}](${f.src})`, `**${f.kind}.** ${text(f.caption)}`))) : '',
  block('kg-check', '**Check before moving on**', step.check.map((c) => `- ${text(c)}`).join('\n'), '<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>'),
  `<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=${step.id}) · [Full procedure](${source(step.docs ?? '../assembly_guide/ch_8_integration/')})</p>`);

const page = `<!-- Generated from guide.json by tools/kit-viewer/build_printable.mjs. Do not edit by hand. -->

# Printable Build Guide

Paper backup of the [3D build guide](index.md) for clean rooms and offline benches. Both come from the same step data.

<p class="kg-screen"><button type="button" class="md-button md-button--primary" onclick="window.print()">Print</button></p>

${table(['#', 'Step', 'Phase', 'Open facts'], guide.map((s, i) => [String(i + 1), `[${text(s.title)}](#${s.id})`, s.optional ? `${s.phase}, optional` : s.phase, openItems(s).length ? `[${openItems(s).length} TBD](#open-items)` : '']))}

${text(TBD)} marks a fact that the sources leave out or disagree on. Ask before you guess.

${guide.map(stepSection).join('\n\n')}

## Open items { #open-items }

Every ${text(TBD)} in the guide, by the step it blocks.

${table(['Step', 'Open item'], guide.flatMap((s, i) => openItems(s).map((item) => [`[${i + 1}. ${text(s.title)}](#${s.id})`, item])))}
`.replace(/\n{3,}/g, '\n\n');

if (process.argv.includes('--check')) {
  const errors = [];
  const saved = existsSync(pagePath) ? readFileSync(pagePath, 'utf8') : '';
  if (saved !== page) {
    const [was, now] = [saved.split('\n'), page.split('\n')];
    const at = now.findIndex((line, i) => line !== was[i]);
    const line = at === -1 ? now.length : at;
    errors.push(`printable.md:${line + 1} drifted from guide.json. Run: npm run build-printable\n  page:  ${was[line] ?? '(missing)'}\n  guide: ${now[line] ?? '(missing)'}`);
  }
  const scenesPath = `${viewerDir}print/scenes.json`;
  const rendered = existsSync(scenesPath) ? JSON.parse(readFileSync(scenesPath, 'utf8')) : {};
  for (const [id, hash] of Object.entries(sceneHashes(guide))) {
    if (rendered[id] !== hash || !existsSync(`${viewerDir}print/${id}.jpg`)) errors.push(`print/${id}.jpg is out of date for step "${id}". Run render_steps.mjs`);
  }
  console.log(`printable guide: ${guide.length} steps compared with guide.json, ${errors.length} drifted`);
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
  }
} else {
  writeFileSync(pagePath, page);
  console.log(`wrote ${pagePath}`);
}
