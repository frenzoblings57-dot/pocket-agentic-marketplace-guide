# Part 1 — Why AI Agents Need Pay-per-Call Data Services

An AI agent can plan a task, but it cannot automatically browse the web, extract a document, query a blockchain, or call an external service unless those capabilities are connected to it.

## The access problem

A useful research agent may need web search, web extraction, document tools, inference, and blockchain RPC during one workflow. Traditional APIs make each capability a separate integration with its own account, API key, billing relationship, quota, and secret-management process.

That model creates friction for small, occasional requests. It also creates more long-lived credentials for developers to protect. An agent that only needs one source lookup should not need a permanent provider relationship for every service it might use.

## Why pay-per-call is useful

Pay-per-call services map a specific request to a specific charge. The agent can discover a capability, inspect its request contract and price, authorize the call, and pay only when the call is needed.

Pocket Network presents its Agentic Marketplace as a catalogue for data APIs, LLM inference, MCP servers, document tools, and blockchain RPC. The catalogue approach lets developers evaluate services by capability instead of relying on an undocumented endpoint list.

## Payment as a request credential

Pocket’s documentation describes a model where agents do not need a traditional API key for the service. Payment becomes part of the request authorization. This does not mean an agent should spend without controls. It means the integration can evaluate a particular payment request instead of exposing a permanent provider secret to every workflow.

## What the agent should verify

Before paying, an agent should verify the service identity, endpoint, current price, supported payment network, requested scope, request and response schema, and maximum allowed spend. These checks should be visible in the integration rather than hidden inside an opaque tool call.

This is the first step in the progression: understand why a discoverable, pay-per-call service layer is useful before looking at the payment mechanics.

## Continue the series

- [Part 2 — How Pocket’s Agentic Marketplace works](part-2-how-the-agentic-marketplace-works.md)
- [Part 3 — Safe MCP and HTTP integration](part-3-safe-mcp-http-integration.md)
- [Main guide and source index](README.md)

## Sources

- [Pocket Network documentation](https://docs.pocket.network/)
- [Pocket Agentic Portal services](https://agent.pocket.network/services)
