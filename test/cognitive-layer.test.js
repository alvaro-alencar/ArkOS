import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const templateDir = path.join(root, 'templates', 'default', '.ai');

const cognitiveFiles = ['CHAT.md', 'THREADS.md', 'KNOWLEDGE.md'];

test('ArkOS package contains the cognitive collaboration layer', () => {
  for (const filename of cognitiveFiles) {
    const target = path.join(templateDir, filename);
    assert.equal(fs.existsSync(target), true, `${filename} must exist in the default template`);
    assert.ok(fs.readFileSync(target, 'utf8').trim().length > 100, `${filename} must contain a useful protocol`);
  }
});

test('CHAT.md is explicitly append-only and secret-safe', () => {
  const chat = fs.readFileSync(path.join(templateDir, 'CHAT.md'), 'utf8');

  assert.match(chat, /append-only/i);
  assert.match(chat, /THREAD:/);
  assert.match(chat, /Nunca registre segredos/i);
});

test('cognitive layer separates conversation, navigation and consolidation', () => {
  const threads = fs.readFileSync(path.join(templateDir, 'THREADS.md'), 'utf8');
  const knowledge = fs.readFileSync(path.join(templateDir, 'KNOWLEDGE.md'), 'utf8');

  assert.match(threads, /mapa de navegação/i);
  assert.match(knowledge, /conhecimento consolidado/i);
});
