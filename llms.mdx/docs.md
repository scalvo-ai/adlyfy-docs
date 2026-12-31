# Introduction (/docs)

Adlyfy is one API in front of Meta, Google Ads, TikTok and Shopify. Your app sends every request to the Adlyfy gateway, and the gateway holds the platform connections, refreshes the tokens and returns one response shape for all of them.

```text
Your app
  │  x-api-key + Authorization: Bearer <access token>
  ▼
Adlyfy gateway  ·  https://api.adlyfy.dev/api/v1
  │  auth and API keys · token storage and refresh · rate limiting · response normalization
  ├──▶ Meta
  ├──▶ Google Ads
  ├──▶ TikTok
  └──▶ Shopify
```

Every endpoint path in this documentation is relative to `https://api.adlyfy.dev/api/v1`.

Start with the [Quick Start](/docs/quick-start) and [Concepts](/docs/concepts), then use the [API reference](/docs/api) to look up each endpoint.