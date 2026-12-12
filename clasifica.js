#!/usr/bin/env node
// modelo-justo: clasifica cada petición y sugiere Haiku, Sonnet u Opus.
// Guarda la sugerencia para que la barra de estado la muestre.
const fs = require('fs');
const path = require('path');
const os = require('os');

const LIGERO = [
  'renombra', 'reanomena', 'rename', 'traduce', 'tradueix', 'translate',
  'ortografía', 'ortografia', 'faltas', 'falta', 'typo', 'formatea', 'format',
  'convierte', 'converteix', 'convert', 'ordena', 'mueve', 'mou ', 'copia',
  'lista los', 'llista', 'list files', 'cuenta', 'compta', 'extrae', 'extreu',
  'pasa a mayúsculas', 'csv', 'json'
];
const PESADO = [
  'estrategia', 'estratègia', 'strategy', 'analiza', 'analitza', 'análisis',
  'anàlisi', 'analysis', 'licitación', 'licitació', 'subvención', 'subvenció',
  'presupuesto', 'pressupost', 'plan ', 'pla ', 'arquitectura', 'architecture',
  'investiga', 'research', 'compara', 'auditoría', 'auditoria', 'audit',
  'refactor', 'depura', 'debug', 'contrato', 'contracte', 'fiscal',
  'por qué', 'per què', 'why', 'diseña', 'dissenya', 'design', 'memoria técnica',
  'memòria tècnica', 'propuesta', 'proposta'
];

function clasifica(texto) {
  const t = (texto || '').toLowerCase();
  const pesado = PESADO.filter(k => t.includes(k)).length;
  const ligero = LIGERO.filter(k => t.includes(k)).length;
  if (t.length > 1500 || pesado >= 2) return { modelo: 'opus', motivo: 'tarea compleja' };
  if (pesado === 1 && ligero === 0) return { modelo: 'opus', motivo: 'requiere análisis' };
  if (ligero > 0 && pesado === 0 && t.length < 400) return { modelo: 'haiku', motivo: 'tarea mecánica' };
  return { modelo: 'sonnet', motivo: 'trabajo habitual' };
}

let entrada = '';
process.stdin.on('data', d => (entrada += d));
process.stdin.on('end', () => {
  let datos = {};
  try { datos = JSON.parse(entrada); } catch (_) {}
  const prompt = datos.prompt || '';
  if (prompt.trim().startsWith('/')) process.exit(0); // ignora comandos

  const r = clasifica(prompt);
  try {
    const dir = path.join(os.homedir(), '.claude', 'modelo-justo');
    fs.mkdirSync(dir, { recursive: true });
    const id = (datos.session_id || 'ultima').replace(/[^a-zA-Z0-9_-]/g, '');
    fs.writeFileSync(path.join(dir, id + '.json'), JSON.stringify({ ...r, t: Date.now() }));
  } catch (_) {}

  const nombre = { haiku: 'Haiku', sonnet: 'Sonnet', opus: 'Opus' }[r.modelo];
  process.stdout.write(JSON.stringify({
    systemMessage: `Modelo justo: ${nombre} (${r.motivo}) · cambia con /model ${r.modelo}`
  }));
  process.exit(0);
});
