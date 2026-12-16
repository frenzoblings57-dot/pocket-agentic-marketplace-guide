# Pocket Agentic Marketplace Guide

A static three-part educational guide about Pocket Network's Agentic Marketplace. It explains why AI agents need pay-per-call data services, how discovery and 402 payment challenges work, and how to integrate with MCP or HTTP while enforcing spending and response controls.

## Local preview

From this directory, run:

```bash
python3 -m http.server 3000 --bind 0.0.0.0
```

Then open `http://localhost:3000/`.

## GitHub Pages

This is a plain static site. Upload the project contents to a GitHub repository, then choose **Settings → Pages → Deploy from a branch**, select the default branch and the root folder, and save. The root `index.html`, `styles.css`, `app.js`, and `manus-routes.json` are ready for a branch-based Pages deployment.

## Sources and limitations

The page links to the official Pocket documentation and Agentic Portal service cards. Service prices, payment networks, status, schemas, and endpoints can change. The examples explain request shapes and safety controls; they do not claim that a paid call succeeded. A real payment-aware client and an authorized wallet are required for a paid retry.
