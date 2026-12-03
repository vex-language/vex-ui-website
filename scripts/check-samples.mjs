#!/usr/bin/env node
// Parses every Vex code block in the docs with `vex fmt -` and reports the
// blocks that don't parse. Blocks whose fence carries `declaration`, such as
// ```vex declaration, list signatures without bodies and are skipped.
// Fragments that aren't top-level declarations are retried inside a function.

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(import.meta.dirname, '..');
const sibling = resolve(root, '../VEX/bin/vex');
const vex = process.env.VEX ?? (existsSync(sibling) ? sibling : 'vex');
const languages = new Set(['vex', 'vx', 'swift']);

function mdxFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return mdxFiles(path);
    return path.endsWith('.mdx') ? [path] : [];
  });
}

function blocks(text) {
  const found = [];
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const open = lines[i].match(/^(\s*)```(\w+)(.*)$/);
    if (!open) continue;
    const [, indent, lang, meta] = open;
    const start = i + 1;
    let end = start;
    while (end < lines.length && lines[end].trim() !== '```') end++;
    if (languages.has(lang) && !/\bdeclaration\b/.test(meta)) {
      const body = lines
        .slice(start, end)
        .map((line) => (line.startsWith(indent) ? line.slice(indent.length) : line))
        .join('\n');
      found.push({ line: start + 1, body });
    }
    i = end;
  }
  return found;
}

function parse(source) {
  const result = spawnSync(vex, ['fmt', '-'], { input: source, encoding: 'utf8' });
  if (result.error) {
    console.error(`Can't run ${vex}: ${result.error.message}. Set VEX to the vex binary.`);
    process.exit(2);
  }
  return { ok: result.status === 0, error: result.stderr.trim().split('\n')[0] ?? '' };
}

let total = 0;
const failures = [];
for (const file of mdxFiles(join(root, 'content'))) {
  for (const block of blocks(readFileSync(file, 'utf8'))) {
    total++;
    const first = parse(block.body + '\n');
    if (first.ok || parse(`fn sample() {\n${block.body}\n}\n`).ok) continue;
    failures.push(`${relative(root, file)}:${block.line}: ${first.error}`);
  }
}

for (const failure of failures) console.log(failure);
console.log(`${total} samples checked, ${failures.length} failed`);
process.exit(failures.length ? 1 : 0);
