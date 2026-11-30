import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../bin/arkos.js', import.meta.url));
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'arkos-handoff-'));
const source = path.join(root, 'source');
const reader = path.join(root, 'reader');
const git = (cwd, ...args) =>
  execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const arkos = (cwd, ...args) =>
  execFileSync(process.execPath, [cli, ...args], { cwd, encoding: 'utf8' });
const facts = {
  architecture: 'Store templates as plain text.',
  rationale: 'Review changes with Git diffs.',
  rejected: 'Do not use an opaque binary format.',
  constraint: 'Never include real client data.',
  next: 'Add a fictional template validation test.'
};
try {
  fs.mkdirSync(source);
  git(source, 'init');
  git(source, 'config', 'user.name', 'ArkOS Benchmark');
  git(source, 'config', 'user.email', 'benchmark@example.invalid');
  fs.writeFileSync(path.join(source, 'README.md'), '# Fictional contract template app\n');
  git(source, 'add', 'README.md');
  git(source, 'commit', '-m', 'Initial fixture');
  arkos(source, 'install', 'all');
  const memory = path.join(source, '.ai');
  fs.writeFileSync(path.join(memory, 'DECISIONS.md'),
    '# Decisions\n\n[decisao] ' + facts.architecture + '\n' +
    '[observado] ' + facts.rationale + '\n' +
    '[decisao] ' + facts.rejected + '\n');
  fs.writeFileSync(path.join(memory, 'CONTEXT.md'),
    '# Context\n\n[observado] ' + facts.constraint + '\n');
  arkos(source, 'close', '--summary', 'Recorded synthetic decisions', '--next', facts.next);
  git(source, 'add', '.ai', 'AGENTS.md', 'CLAUDE.md', '.cursor', '.github');
  git(source, 'commit', '-m', 'Record reviewed operational memory');
  git(root, 'clone', source, reader);
  const read = name => fs.readFileSync(path.join(reader, '.ai', name), 'utf8');
  const documents = {
    architecture: read('DECISIONS.md'),
    rationale: read('DECISIONS.md'),
    rejected: read('DECISIONS.md'),
    constraint: read('CONTEXT.md'),
    next: arkos(reader, 'handoff')
  };
  const checks = Object.fromEntries(Object.entries(facts)
    .map(([key, fact]) => [key, documents[key].includes(fact)]));
  const available = Object.values(checks).filter(Boolean).length;
  console.log(JSON.stringify({
    metric: 'explicitly recorded facts available in fresh clone',
    node: process.version,
    git: git(reader, '--version').trim(),
    arkos: arkos(reader, '--version').trim(),
    available, total: Object.keys(facts).length, checks
  }, null, 2));
  assert.equal(available, Object.keys(facts).length);
  assert.equal(git(reader, 'status', '--porcelain').trim(), '', 'Reader must remain clean');
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
