---
name: buyer-rfq
description: Prepare marine-fuel requirements, create buyer RFQs, record consent and track quote-request status.
---

# Buyer RFQ lifecycle

Establish buyer role and read relevant onboarding guidance. Gather and validate canonical port, product, quantity, unit, delivery window, vessel details and any commercial basis required by the live schema.

Before `create_quote_request` or `record_buyer_quote_consent`, preview the exact material fields and ask the user to confirm unless they explicitly confirmed the same action in the current turn. Respect tool `destructiveHint` and `openWorldHint` annotations; never infer that a write succeeded without a returned result.

Use `get_quote_status` to monitor an existing request. Never place an order, accept a quote, call a quote binding, or invent supplier responses. Return the request identifier, current status, facts returned, assumptions, missing information, actions performed, actions not performed and the next human decision.
