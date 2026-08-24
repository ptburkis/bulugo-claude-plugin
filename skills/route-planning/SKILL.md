---
name: route-planning
description: Plan voyage routes and identify route-relevant or alternative bunkering ports with Bulugo.
---

# Route and port alternatives

Use `plan_route`, `check_route_alternatives` and `list_route_ports` to resolve the voyage and supported ports. Ask for origin and destination when absent; preserve returned distances, coordinates and route assumptions.

Route outputs are planning aids, not navigational instructions. Distinguish operational facts returned by Bulugo from estimated alternatives and recommendations. Combine route results with live market intelligence only when the relevant price or availability tools are present.

This skill is read-only. If the user wants an RFQ, hand the resolved port into the buyer RFQ workflow, which must preview and confirm the request. Respect `openWorldHint`; do not imply exhaustive worldwide port coverage.
