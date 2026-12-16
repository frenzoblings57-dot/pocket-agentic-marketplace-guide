# Part 3 — Safe MCP and HTTP Integration

The safest integration makes the decision points explicit: inspect the service, bound the spend, authorize deliberately, and validate the response.

## MCP integration

An MCP wrapper should expose a narrow tool contract such as:

```text
search_web(query, max_results)
```

The wrapper can enforce a maximum result count, allow only approved service IDs, reject unexpected destinations, and stop before payment if the request violates policy. MCP is an interface for tools; it does not remove the need for payment, spend controls, or response validation.

A good MCP tool should return structured metadata alongside the result, including the service ID, request ID, HTTP status, price, source URL, and whether the response was truncated.

## HTTP integration

For a direct HTTP client, keep the request and payment layers separate. The request layer prepares the method, endpoint, headers, body, and timeout. The payment layer handles a 402 response, checks the terms against policy, signs only after approval, and retries once with the payment attached.

The client should record the service ID, endpoint, request ID, HTTP status, price, payment network, source URL, content type, response-schema status, and truncation or partial-result flags.

## Spending-limit checklist

- Set a maximum spend per call.
- Set a maximum spend per run and per day.
- Allow only approved service IDs and payment networks.
- Reject payment terms that exceed policy.
- Keep signing keys outside prompts, logs, and workflow exports.
- Stop when a payment response is unexpected or malformed.

## Response-validation checklist

- Confirm the response is valid JSON when JSON is expected.
- Confirm the service ID and request ID match the call.
- Check HTTP status and declared content type.
- Validate required fields and types against the service schema.
- Preserve the source URL and provenance metadata.
- Detect truncation, partial results, and provider errors.
- Reject the result instead of guessing when validation fails.

## Safe default lifecycle

> **Discover → inspect the service card → set a spend limit → send the request → read 402 terms → authorize or stop → retry once → validate the response → pass only verified data onward.**

This approach keeps autonomous execution useful without making payment invisible or uncontrolled.

## Complete the series

- [Part 1 — Why agents need pay-per-call data](part-1-why-agents-need-pay-per-call-data.md)
- [Part 2 — How the Agentic Marketplace works](part-2-how-the-agentic-marketplace-works.md)
- [Main guide and source index](README.md)

## Sources

- [Pocket Network documentation](https://docs.pocket.network/)
- [Agentic Portal services](https://agent.pocket.network/services)
- [Agent Integration documentation](https://docs.pocket.network/agent-services/agent-integration/)
