# Supplier coverage update example

Ask: “Show my current port coverage, then prepare to add Singapore for VLSFO and MGO.”

Expected flow:

1. Claude reads current coverage and resolves the canonical port and product names.
2. It previews the proposed addition and identifies any duplicate or unsupported item.
3. It asks for explicit confirmation before changing coverage.
4. It performs only the confirmed update and reports the returned result.
5. A removal or batch replacement requires confirmation naming every exact item.
