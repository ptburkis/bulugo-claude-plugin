# Bulugo Marine Fuel Procurement for Claude

Bulugo brings live marine-fuel procurement workflows into Claude Code. It combines focused skills with Bulugo's authenticated remote MCP service for market intelligence, RFQs, routes, lubricants, supplier operations, notifications and human support.

The plugin never places an order or makes a binding commercial decision. It keeps returned facts separate from assumptions and asks for confirmation before consequential writes.

## Requirements

- A current Claude Code installation
- A Bulugo account with access to the relevant buyer or supplier capabilities
- Network access to `https://my.bulugo.com/v1/mcp`

## Local installation and testing

Clone this repository and run:

```bash
claude plugin validate . --strict
claude --plugin-dir .
```

In Claude Code, approve the Bulugo MCP connection when prompted and authenticate through the supported flow. Do not paste credentials into Claude. Use `/help` to see the seven `/bulugo:*` skills.

Example prompts:

- "Show me current VLSFO prices in Singapore and state the observation time."
- "Prepare a bunker RFQ for Rotterdam next week, but show me the exact request before sending it."
- "Plan my route from Gibraltar to Rotterdam and identify alternative bunkering ports."
- "Show my supplier coverage, then preview adding Singapore for VLSFO and MGO."
- "Check whether my quote-response notifications are configured."

See [`examples/`](examples/) for complete walkthroughs.

## Included skills

- `account-onboarding` — connection, role, account profile and safe setup
- `market-intelligence` — prices, ports, suppliers and market summaries
- `buyer-rfq` — buyer requirements, quote requests, consent and status
- `route-planning` — routes and alternative bunkering ports
- `lubricant-sourcing` — product discovery and lubricant quote requests
- `supplier-operations` — leads, coverage, products, pricing and catalogue changes
- `notifications-support` — contact channels, verification and human handoff

## Safety model

Read operations may run when clearly implied. Before a write, Claude previews the material fields and asks for confirmation unless you explicitly confirmed that same action in the current turn. Removal and bulk changes require exact-item confirmation. Treat prices and availability as time-sensitive and non-binding.

The checked-in capability inventory is generated from Bulugo's canonical MCP implementation. Maintainers can refresh it with `npm run export:capabilities` and detect drift with `npm test`.

## Support

For usage help, use the `notifications-support` skill or email support@bulugo.com. Report vulnerabilities as described in [`SECURITY.md`](SECURITY.md). Privacy details are in [`PRIVACY.md`](PRIVACY.md).

Licensed under Apache-2.0.
