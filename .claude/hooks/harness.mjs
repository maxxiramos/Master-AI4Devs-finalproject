#!/usr/bin/env node
// Hooks del harness del Proyecto Final AI4Devs.
// Uso (desde .claude/settings.json):
//   node .claude/hooks/harness.mjs session-start   -> guarda el modelo de la sesión
//   node .claude/hooks/harness.mjs log-prompt      -> añade el prompt a docs/ai-log/prompts-log.md
//   node .claude/hooks/harness.mjs guard-secrets   -> bloquea leer/escribir .env reales
//
// Principio: el registro NUNCA debe bloquear el trabajo. Ante cualquier error, sale con 0
// y sin escribir nada en stdout (en UserPromptSubmit, stdout se añade al contexto).

import { readFileSync, appendFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const STATE_DIR = join(ROOT, '.claude', '.state');
const LOG_FILE = join(ROOT, 'docs', 'ai-log', 'prompts-log.md');

function readStdin() {
  try { return JSON.parse(readFileSync(0, 'utf8') || '{}'); } catch { return {}; }
}

function redact(text) {
  return String(text)
    .replace(/(sk-[A-Za-z0-9_-]{16,})/g, '[REDACTADO]')
    .replace(/(gh[pousr]_[A-Za-z0-9]{20,})/g, '[REDACTADO]')
    .replace(/(AKIA[0-9A-Z]{16})/g, '[REDACTADO]')
    .replace(/((?:password|passwd|pwd|secret|token|api[_-]?key)\s*[:=]\s*)\S+/gi, '$1[REDACTADO]');
}

function gitBranch() {
  try {
    return execSync('git rev-parse --abbrev-ref HEAD', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] })
      .toString().trim();
  } catch { return 'sin-git'; }
}

function sessionStart(input) {
  // Algunas fuentes de SessionStart (resume, compact…) no traen el modelo: en ese caso
  // se conserva el último conocido en lugar de sobrescribirlo con "desconocido".
  const model = input.model?.display_name || input.model?.id || (typeof input.model === 'string' ? input.model : '');
  if (!model) return;
  mkdirSync(STATE_DIR, { recursive: true });
  writeFileSync(join(STATE_DIR, 'model.txt'), String(model));
}

// Modelo real de la sesión: el último "model" que aparece en el transcript (JSONL).
function modelFromTranscript(path) {
  if (!path) return '';
  try {
    const text = readFileSync(path, 'utf8');
    const tail = text.slice(-400000);
    const all = [...tail.matchAll(/"model"\s*:\s*"((?:claude|anthropic)[^"]*)"/g)];
    return all.length ? all[all.length - 1][1] : '';
  } catch { return ''; }
}

// Quita las etiquetas que Claude Code añade al texto pegado (<pasted_content id="…">).
function cleanPrompt(text) {
  return String(text).replace(/<\/?pasted_content[^>]*>\r?\n?/g, '').trim();
}

function logPrompt(input) {
  const prompt = cleanPrompt(input.prompt ?? '');
  if (!prompt) return;
  mkdirSync(dirname(LOG_FILE), { recursive: true });
  if (!existsSync(LOG_FILE)) {
    appendFileSync(LOG_FILE,
      '# Log automático de prompts (Claude Code)\n\n' +
      '> Generado por el hook `UserPromptSubmit` (`.claude/hooks/harness.mjs`).\n' +
      '> Es la materia prima: los prompts clave se curan en `prompts.md` con `/registrar-prompt`.\n\n');
  }
  let model = modelFromTranscript(input.transcript_path);
  if (!model) { try { model = readFileSync(join(STATE_DIR, 'model.txt'), 'utf8').trim(); } catch {} }
  if (!model) model = 'desconocido';
  const now = new Date();
  const ts = now.toISOString().replace('T', ' ').slice(0, 16);
  const id = `P-${now.toISOString().replace(/\D/g, '').slice(0, 14)}`;
  const fence = prompt.includes('```') ? '````' : '```';
  appendFileSync(LOG_FILE,
    `## ${id}\n\n` +
    `- **Fecha (UTC):** ${ts}\n` +
    `- **Herramienta:** Claude Code\n` +
    `- **Modelo:** ${model}\n` +
    `- **Rama:** ${gitBranch()}\n` +
    `- **Sesión:** ${String(input.session_id ?? '').slice(0, 8)}\n\n` +
    `${fence}text\n${redact(prompt)}\n${fence}\n\n---\n\n`);
}

function guardSecrets(input) {
  const p = input.tool_input?.file_path || input.tool_input?.path || '';
  const name = String(p).split(/[\\/]/).pop();
  const isRealEnv = /^\.env(\..+)?$/.test(name) && !/\.(example|sample|template)$/.test(name);
  if (isRealEnv) {
    process.stderr.write(
      `Bloqueado por guardarraíl: no se permite acceder a ${name}. ` +
      'Usa .env.example con variables vacías y pide al usuario que rellene .env a mano.\n');
    process.exit(2); // exit 2 = bloquear la herramienta y devolver el motivo a Claude
  }
}

const input = readStdin();
try {
  switch (process.argv[2]) {
    case 'session-start': sessionStart(input); break;
    case 'log-prompt': logPrompt(input); break;
    case 'guard-secrets': guardSecrets(input); break;
  }
} catch { /* el registro nunca bloquea */ }
process.exit(0);
