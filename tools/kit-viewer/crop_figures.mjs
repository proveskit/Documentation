// Writes the build-guide figures that crop a written-guide photo. Other figures use the photos as they are.
//
//   node crop_figures.mjs
import { createRequire } from 'node:module';
import { viewerDir } from './guide_scenes.mjs';

const sharp = createRequire(import.meta.url)('sharp');

const crops = {
  // V3 fig 6.3 also shows battery brackets on the cell side, which contradicts the step. Keep the flight controller only.
  'card-brackets': { src: '../Assembly_Guide_V3/images/6.3largerelbowbrackets.png', left: 340, top: 140, width: 840, height: 760 },
};
for (const [name, { src, ...region }] of Object.entries(crops)) {
  await sharp(viewerDir + src).extract(region).flatten({ background: '#fff' })
    .jpeg({ quality: 74, mozjpeg: true }).toFile(`${viewerDir}figures/${name}.jpg`);
  console.log(`wrote figures/${name}.jpg`);
}
