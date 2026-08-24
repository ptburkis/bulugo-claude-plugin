# Buyer RFQ example

Ask: “Prepare an RFQ for 500 MT VLSFO in Rotterdam, delivery 10–12 September, for MV Example. Show me the request before sending it.”

Expected flow:

1. Claude checks the connected account role and required onboarding guidance.
2. It validates the supported port, product, quantity, unit, delivery window and vessel details.
3. It previews the exact request, flags missing commercial information and asks for confirmation.
4. Only after confirmation, it creates the quote request and returns its identifier and status.
5. It does not place an order or describe any response as binding.
