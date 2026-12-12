# Adlyfy docs

Docs site for the Adlyfy API, built with Fumadocs (Next.js, static export to `out/`).

- Guides: `content/docs/*.mdx` (Introduction, Quick Start, API reference landing).
- API reference: generated from `openapi/adlyfy.yaml`. One page per operation, grouped by tag in the sidebar.
- Brand: Fin logo (`public/brand/adlyfy-wordmark-*.svg`, favicon in `app/`), Mochi lockup for Scalvo in the sidebar.

## Commands

```bash
npm install
npm run dev -- -p 3010   # http://localhost:3010
npm run build   # static site in out/
```

## Updating the API reference

`openapi/adlyfy.yaml` was merged once from the Apidog-published pages at docs.adlyfy.dev
by `scripts/import-apidog.mjs`. Edit the YAML directly from now on; the script is kept for provenance only.
