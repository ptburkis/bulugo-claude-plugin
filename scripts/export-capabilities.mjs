#!/usr/bin/env node
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const repoRoot = path.resolve(path.dirname(__filename), '..');
const canonicalRepo = path.resolve(process.env.BULUGO_CANONICAL_REPO || path.join(repoRoot, '..', 'bulugo_lead_gen'));
const outputPath = path.join(repoRoot, 'canonical', 'bulugo-mcp-capabilities.json');

function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]));
  }
  return value;
}

function sha256(value) {
  return createHash('sha256').update(JSON.stringify(stable(value))).digest('hex');
}

function git(args) {
  try {
    return execFileSync('git', ['-C', canonicalRepo, ...args], { encoding: 'utf8' }).trim();
  } catch {
    return null;
  }
}

export async function buildCapabilityManifest() {
  const schemasModule = await import(pathToFileURL(path.join(canonicalRepo, 'src/mcp/schemas.js')));
  const resourcesModule = await import(pathToFileURL(path.join(canonicalRepo, 'src/mcp/resource-loader.js')));
  const schemasDefault = schemasModule.default || {};
  const roleAccess = schemasDefault.SCHEMA_TOOL_ROLES || {};

  const tools = Object.values(schemasModule.TOOL_SCHEMAS).map((tool) => ({
    name: tool.name,
    title: tool.title || '',
    description: tool.description || '',
    annotations: stable(tool.annotations || {}),
    inputSchema: stable(tool.inputSchema || { type: 'object', properties: {} }),
    roleAccess: stable(roleAccess[tool.name] || {})
  }));

  const resources = resourcesModule.RESOURCES.map((resource) => ({
    name: resource.name,
    uri: resource.uri,
    mimeType: resource.mimeType,
    description: resource.description || ''
  }));

  const prompts = resourcesModule.PROMPTS.map((prompt) => ({
    name: prompt.name,
    description: prompt.description || '',
    args: stable(prompt.args || [])
  }));

  const manifest = {
    schemaVersion: 1,
    generatedFrom: {
      repoPath: canonicalRepo,
      commit: git(['rev-parse', 'HEAD']),
      shortCommit: git(['rev-parse', '--short', 'HEAD']),
      branch: git(['branch', '--show-current']),
      statusShort: git(['status', '--short'])
    },
    remoteMcpEndpoint: 'https://my.bulugo.com/v1/mcp',
    counts: {
      tools: tools.length,
      resources: resources.length,
      prompts: prompts.length
    },
    checksums: {
      tools: sha256(tools),
      resources: sha256(resources),
      prompts: sha256(prompts)
    },
    tools,
    resources,
    prompts
  };

  return stable(manifest);
}

if (process.argv.includes('--write')) {
  const manifest = await buildCapabilityManifest();
  mkdirSync(path.dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Wrote ${outputPath}`);
  console.log(`Tools: ${manifest.counts.tools}; resources: ${manifest.counts.resources}; prompts: ${manifest.counts.prompts}`);
}
