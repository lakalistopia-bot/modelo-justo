#!/usr/bin/env node
// Barra de estado de modelo-justo: modelo actual y modelo sugerido.
const fs = require('fs');
const path = require('path');
const os = require('os');

let entrada = '';
process.stdin.on('data', d => (entrada += d));
process.stdin.on('end', () => {
  let datos = {};
  try { datos = JSON.parse(entrada); } catch (_) {}
  const actual = (datos.model && datos.model.display_name) || '¿?';
  let texto = 'Modelo justo: activo · ' + actual;
  try {
    const id = (datos.session_id || 'ultima').replace(/[^a-zA-Z0-9_-]/g, '');
    const f = path.join(os.homedir(), '.claude', 'modelo-justo', id + '.json');
    const r = JSON.parse(fs.readFileSync(f, 'utf8'));
    const nombre = { haiku: 'Haiku', sonnet: 'Sonnet', opus: 'Opus' }[r.modelo];
    const coincide = actual.toLowerCase().includes(r.modelo);
    texto = coincide
      ? `Modelo justo: ✓ ${actual}`
      : `Modelo justo: usa ${nombre} (${r.motivo}) · ahora ${actual}`;
  } catch (_) {}
  process.stdout.write(texto);
});
