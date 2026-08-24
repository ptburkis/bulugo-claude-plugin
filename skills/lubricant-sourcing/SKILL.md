---
name: lubricant-sourcing
description: Search marine lubricants, inspect products and request lubricant quotations through Bulugo.
---

# Lubricant sourcing

Use `search_lubricants`, `get_lubricant_categories`, `get_lubricant_brands` and `get_lubricant_details` to narrow the exact product. Preserve returned product identifiers, brand, category, pack size and units; never substitute a guessed product.

Before `request_lubricant_quote`, validate the live schema, preview the exact request and ask the user to confirm unless they explicitly confirmed it in the current turn. Respect `destructiveHint` and `openWorldHint` annotations.

Return matched facts, unresolved ambiguity, request identifiers and status. Do not place an order, claim availability or describe any quotation as binding.
