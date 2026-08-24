#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildCapabilityManifest } from './export-capabilities.mjs';

const __filename = fileURLToPath(import.meta.url);
const repoRoot = path.resolve(path.dirname(__filename), '..');
const manifestPath = path.join(repoRoot, 'canonical', 'bulugo-mcp-capabilities.json');

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function comparable(manifest) {
  return {
    counts: manifest.counts,
    checksums: manifest.checksums,
    tools: manifest.tools,
    resources: manifest.resources,
    prompts: manifest.prompts,
    remoteMcpEndpoint: manifest.remoteMcpEndpoint
  };
}

const checkedIn = JSON.parse(readFileSync(manifestPath, 'utf8'));
const current = await buildCapabilityManifest();

assert(checkedIn.counts.tools === 47, `Expected 47 checked-in tools, found ${checkedIn.counts.tools}`);
assert(current.counts.tools === 47, `Expected 47 canonical tools, found ${current.counts.tools}`);

const expected = JSON.stringify(comparable(checkedIn), null, 2);
const actual = JSON.stringify(comparable(current), null, 2);

if (expected !== actual) {
  const checkedNames = checkedIn.tools.map((tool) => tool.name);
  const currentNames = current.tools.map((tool) => tool.name);
  const added = currentNames.filter((name) => !checkedNames.includes(name));
  const removed = checkedNames.filter((name) => !currentNames.includes(name));
  throw new Error([
    'Canonical Bulugo MCP capability drift detected.',
    `Added tools: ${added.join(', ') || 'none'}`,
    `Removed tools: ${removed.join(', ') || 'none'}`,
    'Run `npm run export:capabilities` after reviewing the canonical MCP changes.'
  ].join('\n'));
}

console.log('Canonical MCP capability manifest matches current Bulugo MCP source.');
