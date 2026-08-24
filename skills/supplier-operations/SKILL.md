---
name: supplier-operations
description: Manage Bulugo supplier leads, coverage, products, lubricants, tier and pricing freshness or updates.
---

# Supplier operations

Establish supplier role and read current state before proposing changes. Use the live supplier tools for leads, lead outcomes, port coverage, products, lubricants, profile, tier, catalogue and pricing freshness.

For every mutation, preview exact identifiers and material fields and ask the user to confirm unless they explicitly confirmed that same action in the current turn. For removals and batch operations, require explicit confirmation naming every affected item. Treat any tool with `destructiveHint` as consequential and do not expand its scope. Respect `openWorldHint` when describing coverage.

Never expose credentials. Never promise lead delivery through an API, webhook or notification channel unless the live tool result confirms it. Report successes and failures item by item for batch calls, plus actions performed, actions not performed and the next safe step.
