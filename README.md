# Pocket Network’s Agentic Marketplace

AI agents are becoming capable of planning and acting, but their usefulness still depends on reliable access to external data. Search, web extraction, document tools, inference, and blockchain RPC are all services an agent may need during a single task.

The hard part is not only finding an endpoint. Developers also need a clear service contract, a payment boundary, and controls that prevent an autonomous tool call from becoming an uncontrolled spend.

This article explains Pocket Network’s Agentic Marketplace in three parts: why agents need pay-per-call services, how the marketplace works, and how to integrate safely through MCP or HTTP.

## Explore the three sections

- [Part 1 — Why AI agents need pay-per-call data services](https://github.com/frenzoblings57-dot/pocket-agentic-marketplace-guide#part-one)
- [Part 2 — How Pocket’s Agentic Marketplace works](https://github.com/frenzoblings57-dot/pocket-agentic-marketplace-guide#part-two)
- [Part 3 — Safe MCP or HTTP integration](https://github.com/frenzoblings57-dot/pocket-agentic-marketplace-guide#part-three)
- [Open the full interactive guide](https://github.com/frenzoblings57-dot/pocket-agentic-marketplace-guide)

For the three distinct publication URLs required by the quest, read the dedicated pieces:

- [Published Part 1 — Why Agents Need Pay-per-Call Data](part-1-why-agents-need-pay-per-call-data.md)
- [Published Part 2 — How the Agentic Marketplace Works](part-2-how-the-agentic-marketplace-works.md)
- [Published Part 3 — Safe MCP and HTTP Integration](part-3-safe-mcp-http-integration.md)

---

## Part 1 — Why AI agents need pay-per-call data services

### Agents need more than a model

A language model can plan a research task, but it cannot automatically browse the web, extract a document, query a blockchain, or call an external service unless those capabilities are connected to it. An agent may need several services during one workflow:

- web search and web extraction;
- document and data tools;
- LLM inference;
- MCP servers;
- blockchain RPC and related network data.

A service catalogue lets developers discover capabilities by what they do instead of maintaining a private list of unknown endpoints.

### The traditional API problem

Traditional APIs often require a separate account, API key, billing relationship, quota system, and secret-management process. That creates friction when an agent needs a small amount of data for a single task. It also creates more long-lived credentials for developers to protect.

Pay-per-call services offer a different model: discover a capability, inspect its price and request schema, authorize a specific call, and pay only when the call is actually made.

### Payment can be the request credential

Pocket’s documentation describes a model in which agents do not need a traditional API key for the service. Payment becomes part of the request authorization. This does not mean an agent should spend without controls. It means the integration can evaluate a specific payment request instead of exposing a permanent provider secret to every workflow.

### What an agent should verify before paying

Before an autonomous client approves a request, it should verify the service identity, endpoint, current price, supported payment network, requested scope, request and response schema, and maximum allowed spend. These checks should be visible in the integration rather than hidden inside an opaque tool call.

---

## Part 2 — How Pocket’s Agentic Marketplace works

Pocket describes its network as infrastructure for data services used by AI agents. Services can include data APIs, LLM inference, MCP servers, document tools, and blockchain RPC. The practical lifecycle is:

> **Discover → quote → authorize → retry → validate**

### 1. Discover a service

The Agentic Portal is the human-readable catalogue. A service card can show the service ID, protocol, endpoint, supported methods, request and response formats, pricing, payment networks, and current status.

For example, the AgentSearch Web Search service has a service page and a REST endpoint. A current service card should always be checked before a paid request because prices, networks, schemas, and availability can change.

### 2. Send the initial request

The caller sends the request in the protocol advertised by the service. A representative search request has this shape:

```http
POST https://agent.pocket.network/v1/agentsearch-web-search-v1/v1/search
content-type: application/json

{
  "query": "Pocket Network Shannon developer documentation",
  "max_results": 3
}
```

A first paid call may not immediately return the final data. Instead, the service can return an HTTP `402 Payment Required` response containing the payment terms needed to continue.

### 3. Treat 402 as an authorization boundary

`402 Payment Required` is not just a generic failure. It is a structured decision point:

1. Read the payment terms.
2. Check the service identity, amount, network, and requested scope.
3. Compare the amount with the agent’s per-call and daily limits.
4. Sign through a payment-aware client if the request is approved.
5. Retry the request with the payment attached.

The caller should never blindly retry a 402 response, and a normal HTTP node does not automatically perform wallet signing or payment settlement.

### 4. Understand x402 and MPP as the payment layer

The x402/MPP boundary carries the terms needed to authorize and settle a paid request. It should be kept separate from the agent’s reasoning layer. Wallet material belongs in a dedicated payment-aware component and should never be placed in prompts, workflow exports, screenshots, or ordinary logs.

### 5. Receive from a service provider and validate

The marketplace connects the request to service providers that return the advertised result. A successful HTTP status is not enough to establish that the data is usable. The caller should check the response schema, service identity, provenance, content type, status metadata, and truncation indicators before passing the result to a model or downstream automation.

### A service example: Web Extract

The AgentSearch Web Extract service accepts a source URL and can return Markdown or text. A representative request has this shape:

```http
POST https://agent.pocket.network/v1/agentsearch-web-extract-v1/v1/extract
content-type: application/json

{
  "url": "https://docs.pocket.network/",
  "formats": ["markdown", "text"],
  "max_chars": 12000
}
```

This example shows the request format only. It does not claim that a paid call succeeded. A real paid retry requires a payment-aware client and an authorized wallet.

---

## Part 3 — Safe MCP or HTTP integration

The safest integration makes the decision points explicit: inspect the service, bound the spend, authorize deliberately, and validate the response.

### MCP integration

An MCP wrapper should expose a narrow tool contract such as:

```text
search_web(query, max_results)
```

The wrapper can enforce a maximum result count, allow only approved service IDs, reject unexpected destinations, and stop before payment if the request violates policy. MCP is an interface for tools; it does not remove the need for payment, spend controls, or response validation.

A good MCP tool should return structured metadata alongside the result, including the service ID, request ID, HTTP status, price, source URL, and whether the response was truncated.

### HTTP integration

For a direct HTTP client, keep the request and payment layers separate. The request layer prepares the method, endpoint, headers, body, and timeout. The payment layer handles a 402 response, checks the terms against policy, signs only after approval, and retries once with the payment attached.

The client should record:

- service ID and endpoint;
- request ID and HTTP status;
- price and payment network;
- source URL and content type;
- response schema status;
- truncation or partial-result flags.

### Spending-limit checklist

Before enabling a paid agent workflow:

- Set a maximum spend per call.
- Set a maximum spend per run and per day.
- Allow only approved service IDs and payment networks.
- Reject payment terms that exceed the policy.
- Keep signing keys outside prompts, logs, and workflow exports.
- Stop when a payment response is unexpected or malformed.

### Response-validation checklist

Before an agent treats a result as evidence:

- Confirm the response is valid JSON when JSON is expected.
- Confirm the service ID and request ID match the call.
- Check the HTTP status and declared content type.
- Validate required fields and types against the service schema.
- Preserve the source URL and provenance metadata.
- Detect truncation, partial results, and provider errors.
- Reject the result instead of guessing when validation fails.

### Safe default lifecycle

The complete safe flow is:

> **Discover → inspect the service card → set a spend limit → send the request → read 402 terms → authorize or stop → retry once → validate the response → pass only verified data onward.**

This approach keeps autonomous execution useful without making payment invisible or uncontrolled.

---

## Full guide and sources

Read the interactive diagrams and copyable examples in the [full Pocket Agentic Marketplace Guide](https://github.com/frenzoblings57-dot/pocket-agentic-marketplace-guide).

Primary sources:

- [Pocket Network documentation](https://docs.pocket.network/)
- [Pocket Agentic Portal services](https://agent.pocket.network/services)
- [AgentSearch Web Search service](https://agent.pocket.network/services/agentsearch-web-search-v1)
- [AgentSearch Web Extract service](https://agent.pocket.network/services/agentsearch-web-extract-v1)

Prices, payment networks, service status, schemas, and endpoints can change. Verify the live service card before running a paid request. The examples explain request shapes and safety controls; they do not claim that a paid call succeeded.
