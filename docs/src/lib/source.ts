import { getCollection } from 'astro:content';
import { type InferPageType, llms, loader } from 'fumadocs-core/source';
import { toFumadocsSource } from '@fumadocs/astro/source';
import { openapi } from './openapi';
import { docsRoute } from './shared';

export const source = loader(
  {
    docs: toFumadocsSource(await getCollection('docs'), await getCollection('meta')),
    openapi: await openapi.staticSource({ baseDir: 'server/openapi' }),
  },
  {
    baseUrl: docsRoute,
    plugins: [openapi.loaderPlugin()],
  },
);

export type Page = InferPageType<typeof source>;

/** `/llms.txt`, `/llms-full.txt` and `<page>.md` */
export const docsLlms = llms(source, {
  renderPage: async (page) => {
    if (page.type === 'openapi') return JSON.stringify(page.data.getSchema().bundled, null, 2);

    return `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`;
  },
});
