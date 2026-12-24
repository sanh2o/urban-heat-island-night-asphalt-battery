import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { absorbedGwhPerKm2, heatSavedGwh } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.surfaces.map(s=>({ ...s, gwh: absorbedGwhPerKm2(s.albedo, 6) }));
const sav = heatSavedGwh(1, 0.08, 0.70, 6);
fs.writeFileSync(path.join(root, 'results/results.csv'), ['surface,albedo,absorbed_gwh_km2_day', ...rows.map(r=>`${r.id},${r.albedo},${r.gwh.toFixed(2)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Urban Asphalt Thermal-Battery Math', '',
  `Under **6 kWh/m²** summer sun, **1 km² of fresh black asphalt (α=0.08)** absorbs **${rows[0].gwh.toFixed(2)} GWh/day** of solar heat — **${(rows[0].gwh/rows[4].gwh).toFixed(1)}× more** than a cool white roof (α=0.70, **${rows[4].gwh.toFixed(2)} GWh/day**). Converting 1 km² rejects **${sav.toFixed(2)} GWh/day** back to space.`, '',
  '## What This Calculation Cannot Say',
  '- Grass/parks stay cooler than their 0.25 albedo implies because evapotranspiration turns sunlight into latent vapor instead of air heat.',
  '- High-albedo roads can bounce glare onto pedestrians unless tuned with diffuse pigments.', ''
].join('\n'));
console.log('Wrote urban heat island results');
