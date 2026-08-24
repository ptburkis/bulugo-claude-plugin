# Agent Trace Worksheet

## Header
- Worksheet: agent-worksheets/2026-08-25-934-claude-plugin.md
- Project: Bulugo Claude plugin
- Ticket / Brain concern: #934 - Claude plugin: package Bulugo MCP workflows for Anthropic directory submission
- Agent label: bulugo-934-claude-plugin
- Agent/session: agent:devon:subagent:bdc740bd-8070-4437-b8e4-a4705428e118
- Branch: feature/934-claude-plugin
- Started: 2026-08-25T00:14:59+01:00
- Last updated: 2026-08-25T00:24:00+01:00
- Status: in-progress

## Goal
- Requested outcome: Create a standalone, submission-ready public Claude plugin repository at /home/peter/.openclaw/workspace/repos/bulugo-claude-plugin, grounded only in the canonical MCP surface from /home/peter/.openclaw/workspace/repos/bulugo_lead_gen.
- Definition of done: Repository contains a valid Claude plugin manifest, remote MCP configuration for https://my.bulugo.com/v1/mcp, workflow-oriented user skills, README, Apache-2.0 license, security/privacy disclosures, examples, drift checks, local validation evidence, clean-clone verification, logical commits, and final annotated worksheet tag.
- Out of scope: Modifying or deploying repos/bulugo_lead_gen, creating a GitHub remote, pushing, or submitting Anthropic's form.

## Context
- Source ticket/concern/brief: Brain concern #934 fetched from http://100.127.96.90:3075/api/concerns/934.
- Relevant standards/skills read: DEV-STANDARDS.md Section 0, skills/dev-project/SKILL.md, skills/bulugo-brain/SKILL.md, Anthropic Claude Code plugin docs and plugin reference.
- Active agents checked: User brief said Bulugo gate already found none; local `subagents list` command was unavailable (`command not found`).
- Baseline git status: New repository initialized; canonical repos/bulugo_lead_gen left read-only with unrelated dirty state `?? worktrees/`.

## Risk And Scope
- Size/risk classification: Medium/security-sensitive
- Review gate: Focused automated tests, strict Claude plugin validation if available, structured self-review, secrets/internal-data scan, clean-clone verification.
- Assumptions: This repository is a Claude Code plugin package using the current `.claude-plugin/plugin.json`, root `skills/`, and root `.mcp.json` structure documented by Anthropic. Publication URL metadata may remain placeholder until James creates the public GitHub remote.
- Expected changed areas/files: New repo only: plugin manifest, MCP config, workflow skills, docs, examples, canonical capability manifest, validation scripts, worksheet.
- External systems touched: Brain activity API for start/finish logs; no production deploy, no GitHub remote, no Anthropic form submission.

## Plan
- [x] Gate / coordination
- [x] Baseline evidence
- [x] Tests first / reproduction
- [ ] Implementation
- [ ] Review
- [ ] Deploy
- [ ] Verify
- [ ] Handoff / closeout

## Evidence Log
Record concise evidence, not giant logs. Include command, result, and artifact path when useful.

| Time | Evidence |
| --- | --- |
| 2026-08-25T00:14:59+01:00 | `curl /api/concerns/934`: concern active, DoD confirmed, no decisions/comments. |
| 2026-08-25T00:14:59+01:00 | `node --input-type=module` in canonical repo: 47 tools exported from `src/mcp/schemas.js`; 22 resources and 12 prompts exported from `src/mcp/resource-loader.js`. |
| 2026-08-25T00:14:59+01:00 | Official docs reviewed: Anthropic plugin structure, plugin manifest schema, root `.mcp.json`, validation, `--strict`, and community submission steps. |
| 2026-08-25T00:24:00+01:00 | Added test/validation scripts before plugin implementation: structure checks, public-data/secret scan, and canonical tool drift comparison. |

## Decisions
| Time | Decision | Rationale |
| --- | --- | --- |
| 2026-08-25T00:14:59+01:00 | Use root `skills/` plus root `.mcp.json` and a strict `.claude-plugin/plugin.json`. | Matches current Anthropic Claude Code plugin docs for shareable plugins with MCP servers and multiple skills. |
| 2026-08-25T00:14:59+01:00 | Treat the package as medium/security-sensitive. | It exposes authenticated buyer/supplier workflows through a public plugin and requires careful confirmation guidance. |

## Changes
| Commit | Summary | Tests/Evidence |
| --- | --- | --- |
| 602f76e | Worksheet created and repo initialized. | Concern, standards, docs, and canonical MCP inventory read. |
| pending | Test and validation scripts added first. | `npm test` expected to fail until plugin package files and canonical manifest are added. |

## Verification
- Automated tests: Test scripts added; first full pass pending implementation.
- Manual/browser checks: Not applicable; docs/plugin package only.
- Deployment: Not applicable; no deploy requested.
- Logs: Not applicable.
- Screenshots/artifacts: Not applicable.

## Handoff
- Current state: Repository initialized on feature/934-claude-plugin; worksheet and validation scripts created.
- Last completed step: Standards, concern, official docs, canonical MCP surface inventory, and test scripts.
- Next exact step: Route proposed Claude plugin skills through Skill Workshop, then write plugin files and exported capability manifest.
- Blockers: None.
- Files likely relevant next: `.claude-plugin/plugin.json`, `.mcp.json`, `skills/*/SKILL.md`, `scripts/*`, `canonical/bulugo-mcp-capabilities.json`.
- Commands to resume: `cd /home/peter/.openclaw/workspace/repos/bulugo-claude-plugin && git status --short --branch`.

## Final Linkage
- Final commit: pending
- Worksheet tag: pending
- Brain/ticket update: started activity logged; completion update pending
