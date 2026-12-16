# Part 2 — How Pocket’s Agentic Marketplace Works

Pocket describes its network as infrastructure for data services used by AI agents. Services can include data APIs, LLM inference, MCP servers, document tools, and blockchain RPC.

The practical request lifecycle is:

> **Discover → quote → authorize → retry → validate**

## 1. Discover a service

The Agentic Portal is the human-readable catalogue. A service card can show the service ID, protocol, endpoint, supported methods, request and response formats, pricing, payment networks, and status.

A developer should check the current service card before calling. Prices, payment networks, schemas, and availability can change.

## 2. Send the initial request

A representative AgentSearch request has this shape:

```http
POST https://agent.pocket.network/v1/agentsearch-web-search-v1/v1/search
content-type: application/json

{
  "query": "Pocket Network Shannon developer documentation",
  "max_results": 3
}
```

A first paid call may return an HTTP `402 Payment Required` response containing the terms needed to continue.

## 3. Treat 402 as an authorization boundary

A 402 response is not merely a generic failure. It is a decision point:

1. Read the payment terms.
2. Check the service identity, amount, network, and scope.
3. Compare the amount with per-call and daily limits.
4. Sign through a payment-aware client only if approved.
5. Retry with the payment attached.

A normal HTTP node does not automatically perform wallet signing or payment settlement, so an integration must make this boundary explicit.

## 4. Understand x402 and MPP

The x402/MPP boundary carries the terms needed to authorize and settle a paid request. Wallet material belongs in a dedicated payment-aware component. It should never be placed in prompts, workflow exports, screenshots, or ordinary logs.

## 5. Receive from a provider and validate

The marketplace connects the request to service providers that return the advertised result. A successful HTTP status is not enough to establish that the data is usable. The caller should check the response schema, service identity, provenance, content type, status metadata, and truncation indicators before passing the result to a model.

## Example: Web Extract

The AgentSearch Web Extract service accepts a source URL and can return Markdown or text:

```http
POST https://agent.pocket.network/v1/agentsearch-web-extract-v1/v1/extract
content-type: application/json

{
  "url": "https://docs.pocket.network/",
  "formats": ["markdown", "text"],
  "max_chars": 12000
}
```

This shows the request format only. It does not claim that a paid call succeeded. A real paid retry requires a payment-aware client and an authorized wallet.

## Continue the series

- [Part 1 — Why agents need pay-per-call data](part-1-why-agents-need-pay-per-call-data.md)
- [Part 3 — Safe MCP and HTTP integration](part-3-safe-mcp-http-integration.md)
- [Main guide and source index](README.md)

## Sources

- [Pocket Network documentation](https://docs.pocket.network/)
- [Agentic Portal services](https://agent.pocket.network/services)
- [AgentSearch Web Search service](https://agent.pocket.network/services/agentsearch-web-search-v1)
- [AgentSearch Web Extract service](https://agent.pocket.network/services/agentsearch-web-extract-v1)
