---
name: market-intelligence
description: Research live marine-fuel prices, supported ports, suppliers and market summaries through Bulugo.
---

# Market intelligence

Use Bulugo tools such as `get_fuel_prices`, `list_fuel_ports`, `get_fuel_market_summary`, `search_suppliers` and `get_market_overview` as appropriate. Resolve canonical port and product names rather than guessing.

Report observation timestamps, currency, unit, price basis and coverage exactly as returned. Treat all prices and availability as time-sensitive and non-binding. Never invent missing prices, suppliers, ports, products or compliance status.

Distinguish Bulugo facts from analysis, assumptions and missing data. If the needed tool is absent, or `openWorldHint` means external information may be incomplete, state the limitation instead of substituting an undocumented endpoint. This skill is read-only; do not turn research into an RFQ without a separate preview and confirmation.
