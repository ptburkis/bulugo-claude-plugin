#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const repoRoot = path.resolve(path.dirname(__filename), '..');
const requiredFiles = [
  '.claude-plugin/plugin.json',
  '.mcp.json',
  'README.md',
  'LICENSE',
  'SECURITY.md',
  'PRIVACY.md',
  'canonical/bulugo-mcp-capabilities.json',
  'examples/buyer-rfq.md',
  'examples/supplier-coverage-update.md'
];

function fail(message) {
  throw new Error(message);
}

function readJson(relativePath) {
  return JSON.parse(readFileSync(path.join(repoRoot, relativePath), 'utf8'));
}

for (const file of requiredFiles) {
  if (!existsSync(path.join(repoRoot, file))) fail(`Missing required file: ${file}`);
}

const plugin = readJson('.claude-plugin/plugin.json');
if (plugin.name !== 'bulugo') fail('Plugin name must be bulugo.');
if (plugin.license !== 'Apache-2.0') fail('Plugin license must be Apache-2.0.');
if (plugin.skills !== './skills/') fail('Plugin skills path must be ./skills/.');
if (plugin.mcpServers !== './.mcp.json') fail('Plugin mcpServers path must be ./.mcp.json.');

const mcp = readJson('.mcp.json');
if (mcp.mcpServers?.bulugo?.type !== 'http') fail('Bulugo MCP server must use HTTP transport.');
if (mcp.mcpServers?.bulugo?.url !== 'https://my.bulugo.com/v1/mcp') fail('Unexpected Bulugo MCP endpoint.');
if (JSON.stringify(mcp).match(/Bearer|blg_|api[_-]?key|secret/i)) fail('MCP config must not contain credentials.');

const manifest = readJson('canonical/bulugo-mcp-capabilities.json');
if (manifest.counts?.tools !== 47) fail(`Capability manifest must contain 47 tools; found ${manifest.counts?.tools}.`);
if (manifest.counts?.resources < 1 || manifest.counts?.prompts < 1) fail('Capability manifest must include resources and prompts.');

const skillsDir = path.join(repoRoot, 'skills');
const skillDirs = readdirSync(skillsDir).filter((entry) => statSync(path.join(skillsDir, entry)).isDirectory()).sort();
if (skillDirs.length !== 7) fail(`Expected 7 workflow skills, found ${skillDirs.length}.`);

const allSkillText = skillDirs.map((entry) => readFileSync(path.join(skillsDir, entry, 'SKILL.md'), 'utf8')).join('\n');
for (const phrase of ['preview', 'confirm', 'destructiveHint', 'openWorldHint', 'Never expose credentials']) {
  if (!allSkillText.includes(phrase)) fail(`Skill safety guidance missing phrase: ${phrase}`);
}

function publicTextFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === '.git' || entry.name === 'node_modules') return [];
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return publicTextFiles(fullPath);
    return /\.(md|json|mjs|txt)$/.test(entry.name) ? [fullPath] : [];
  });
}

const repoText = publicTextFiles(repoRoot).map((file) => readFileSync(file, 'utf8')).join('\n');

const forbiddenPatterns = [
  /100\.127\.96\.90/,
  /37\.60\.235\.91/,
  /clawd2?\.tail/i,
  /\/home\/peter\//,
  /blg_[A-Za-z0-9_=-]{8,}/,
  /Authorization:\s*Bearer\s+(?!YOUR_BULUGO_API_KEY)/i
];

for (const pattern of forbiddenPatterns) {
  if (pattern.test(repoText)) fail(`Potential internal URL, token, or credential found: ${pattern}`);
}

console.log('Plugin structure, safety guidance, endpoint, and public-data checks passed.');
