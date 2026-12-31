import { llms, loader } from 'fumadocs-core/source';
import { docsRoute } from './shared';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { openapi } from './openapi';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
  },
  meta: {
    schema: metaSchema,
  },
});

// API reference pages, one per operation, grouped by tag under /docs/api.
async function apiSource() {
  const source = await openapi.staticSource({
    baseDir: 'api',
    groupBy: 'tag',
    meta: { folderStyle: 'separator' },
    // "TikTok - Smart+ Campaigns" -> "tiktok-smart-campaigns"
    slugify: (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  });
  // The root folder is the API reference: give it a title and the landing page from content/docs/api.
  for (const file of source.files) {
    if (file.type === 'meta' && file.path === 'api/meta.json') {
      const data = file.data as { title?: string; pages?: string[] };
      data.title = 'API reference';
      data.pages = ['index', ...(data.pages ?? [])];
    }
  }
  return source;
}

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader(
  {
    docs: docs.toFumadocsSource(),
    openapi: await apiSource(),
  },
  {
    baseUrl: docsRoute,
    plugins: [openapi.loaderPlugin()],
  },
);

// A page's own operation and the shared schemas it uses. The whole spec on every API page took
// llms-full.txt past GitHub's 100 MB file limit.
function operationOf(document: any, operations: { path: string; method: string }[]) {
  const paths: Record<string, Record<string, unknown>> = {};
  for (const { path, method } of operations) (paths[path] ??= {})[method] = document.paths?.[path]?.[method];
  const schemas: Record<string, unknown> = {};
  const collect = (value: unknown) => {
    for (const [, name] of (JSON.stringify(value) ?? '').matchAll(/"#\/components\/schemas\/([^"]+)"/g)) {
      if (name in schemas) continue;
      schemas[name] = document.components?.schemas?.[name];
      collect(schemas[name]);
    }
  };
  collect(paths);
  return Object.keys(schemas).length ? { paths, components: { schemas } } : { paths };
}

export const docsLlms = llms(source, {
  renderPage: async (page) => {
    if (page.type === 'openapi') {
      const { operations = [] } = page.data.getOpenAPIPageProps();
      return `# ${page.data.title} (${page.url})

\`\`\`json
${JSON.stringify(operationOf(page.data.getSchema().bundled, operations), null, 2)}
\`\`\``;
    }

    return `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`;
  },
  // link to the files under `/llms.mdx`
  renderUrl: (item) => (/^\/.*\.(md|txt)$/.test(item.url) ? `/llms.mdx${item.url}` : item.url),
});
