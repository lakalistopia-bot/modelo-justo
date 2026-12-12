#!/usr/bin/env node
// modelo-justo: clasifica cada petición y sugiere Haiku, Sonnet u Opus.
// Guarda la sugerencia para que la barra de estado la muestre.
const fs = require('fs');
const path = require('path');
const os = require('os');

// Cada palabra o frase cuenta solo si aparece entera: «copia» no salta con «copiar»
// ni «design» con «designar». Añade las formas que uses (traduce, traducir...).
const LIGERO = [
  'renombra', 'renombrar', 'reanomena', 'rename', 'traduce', 'traducir', 'tradúcelo',
  'tradueix', 'traduir', 'translate', 'ortografía', 'ortografia', 'typo', 'typos',
  'formatea', 'formatear', 'format', 'convierte', 'convertir', 'converteix', 'convert',
  'ordena', 'ordenar', 'mueve', 'mover', 'mou', 'copia', 'copiar', 'lista los', 'llista',
  'list files', 'cuántos', 'cuántas', 'quants', 'quantes', 'extrae', 'extraer', 'extreu',
  'pasa a mayúsculas', 'csv', 'json'
];
const PESADO = [
  'estrategia', 'estratègia', 'strategy', 'analiza', 'analizar', 'analitza', 'analitzar',
  'análisis', 'anàlisi', 'analysis', 'licitación', 'licitació', 'subvención', 'subvenció',
  'presupuesto', 'pressupost', 'plan', 'pla', 'arquitectura', 'architecture', 'investiga',
  'investigar', 'research', 'compara', 'comparar', 'auditoría', 'auditoria', 'audit',
  'refactor', 'depura', 'depurar', 'debug', 'contrato', 'contracte', 'fiscal', 'por qué',
  'per què', 'why', 'diseña', 'diseñar', 'dissenya', 'dissenyar', 'design',
  'memoria técnica', 'memòria tècnica', 'propuesta', 'proposta'
];

// Busca la palabra entera (con letras acentuadas incluidas).
const escapa = k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const patron = k => new RegExp('(?<![\\p{L}\\p{N}])' + escapa(k.trim()) + '(?![\\p{L}\\p{N}])', 'u');
const PAT_LIGERO = LIGERO.map(patron);
const PAT_PESADO = PESADO.map(patron);

function clasifica(texto) {
  const t = (texto || '').toLowerCase();
  const pesado = PAT_PESADO.filter(r => r.test(t)).length;
  const ligero = PAT_LIGERO.filter(r => r.test(t)).length;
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
