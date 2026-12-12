import { createOpenAPI } from 'fumadocs-openapi/server';

// The Adlyfy API spec, merged from the published docs (see scripts/import-apidog.mjs).
export const openapi = createOpenAPI({
  input: ['./openapi/adlyfy.yaml'],
});
