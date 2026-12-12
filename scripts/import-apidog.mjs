// One-off importer: merges the OpenAPI YAML embedded in each Apidog-published
// page of docs.adlyfy.dev into one spec at openapi/adlyfy.yaml.
// Apidog's "#/definitions/<id>" refs are rewritten to the named schema of the
// page whose filename carries that id (<name>-<id>d0.md).
// Usage: node scripts/import-apidog.mjs <dir-with-downloaded-md-pages>
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse, stringify } from 'yaml';

const src = resolve(process.argv[2] ?? '.');
const files = readdirSync(src).filter((f) => f.endsWith('.md'));

const pages = [];
const guides = [];
for (const f of files) {
  const text = readFileSync(join(src, f), 'utf8');
  const m = text.match(/```yaml\n([\s\S]*?)```/);
  if (m) pages.push({ file: f, doc: parse(m[1]) });
  else guides.push(f);
}

// id -> schema name, from the schema pages' filenames
const idToSchema = {};
for (const { file, doc } of pages) {
  const id = file.match(/-(\d+)d0\.md$/)?.[1];
  const names = Object.keys(doc.components?.schemas ?? {});
  if (id && names.length) idToSchema[id] = names[0];
}

const strip = (v) => {
  if (Array.isArray(v)) return v.map(strip);
  if (v && typeof v === 'object') {
    const out = {};
    for (const [k, x] of Object.entries(v)) if (!k.startsWith('x-apidog')) out[k] = strip(x);
    return out;
  }
  return v;
};
const rewrite = (v) => {
  if (Array.isArray(v)) return v.map(rewrite);
  if (v && typeof v === 'object') {
    const out = {};
    for (const [k, x] of Object.entries(v)) {
      if (k === '$ref' && typeof x === 'string' && x.startsWith('#/definitions/')) {
        const id = x.split('/').pop();
        const name = idToSchema[id];
        if (!name) throw new Error(`unmapped definition ${id}`);
        out[k] = `#/components/schemas/${name}`;
      } else out[k] = rewrite(x);
    }
    return out;
  }
  return v;
};
const canon = (v) => JSON.stringify(v, Object.keys(v ?? {}).sort());

const paths = {};
const schemas = {};
const conflicts = [];
for (const { file, doc } of pages) {
  for (const [p, item] of Object.entries(doc.paths ?? {})) {
    const clean = rewrite(strip(item));
    for (const method of Object.keys(clean)) {
      if (paths[p]?.[method]) conflicts.push(`${method.toUpperCase()} ${p} repeated in ${file}`);
    }
    paths[p] = { ...(paths[p] ?? {}), ...clean };
  }
  for (const [k, v] of Object.entries(doc.components?.schemas ?? {})) {
    const clean = rewrite(strip(v));
    if (schemas[k] && canon(schemas[k]) !== canon(clean)) conflicts.push(`schema ${k} differs in ${file}`);
    schemas[k] ??= clean;
  }
}

// Apidog puts folder paths in tags ("Meta/Meta - Campaigns"): keep the leaf name, and
// one tag per operation so each operation appears once in the sidebar.
for (const item of Object.values(paths)) for (const op of Object.values(item)) if (op.tags) op.tags = [op.tags[0].split("/").pop().trim()];

// Apidog's "{{api-key}}" style placeholders would prefill the playground fields: drop them.
for (const item of Object.values(paths)) for (const op of Object.values(item))
  for (const prm of op.parameters ?? []) if (typeof prm.example === 'string' && prm.example.includes('{{')) delete prm.example;

// Operations without an operationId get one from their summary, so their pages get short URLs
// ("Activate adAccount" -> activateAdAccount) instead of the path plus the method.
for (const item of Object.values(paths)) for (const op of Object.values(item)) if (!op.operationId && op.summary) {
  const words = op.summary.split(/[^A-Za-z0-9]+/).filter(Boolean);
  op.operationId = words.map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w.toLowerCase())).join("");
}

// Sidebar titles come from x-displayName, so "TikTok" is not split into "Tik Tok".
const tagNames = [...new Set(Object.values(paths).flatMap((i) => Object.values(i).flatMap((o) => o.tags ?? [])))].sort();

const spec = {
  openapi: '3.0.1',
  tags: tagNames.map((name) => ({ name, 'x-displayName': name })),
  info: { title: 'Adlyfy API', version: '1.0.0', description: '' },
  servers: [{ url: 'https://api.adlyfy.dev', description: 'PROD' }],
  paths,
  components: { schemas, securitySchemes: {} },
};
mkdirSync(resolve('openapi'), { recursive: true });
writeFileSync(resolve('openapi/adlyfy.yaml'), stringify(spec));
console.log(`paths=${Object.keys(paths).length} schemas=${Object.keys(schemas).length} guides=${guides.length}`);
console.log(`conflicts=${conflicts.length}`, conflicts.slice(0, 10));
