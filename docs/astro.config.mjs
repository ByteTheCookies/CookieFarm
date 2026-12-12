// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import fumadocs, { serializeSitemap } from '@fumadocs/astro';
import { remarkSteps } from '@fumadocs/satteri/remark-steps';
import { remarkBlockId } from '@fumadocs/satteri/remark-block-id';

export default defineConfig({
  site: 'https://cookiefarm.bytethecookies.org',
  // pages are prerendered, only `prerender = false` routes (feedback, MCP, install.sh) need the server
  adapter: node({ mode: 'standalone' }),
  integrations: [
    fumadocs({
      components: './src/components/mdx.tsx',
      // block IDs for `<FeedbackText />`
      mdastPlugins: [remarkSteps(), remarkBlockId({ addDataAttribute: 'feedback' })],
      lastModified: true,
    }),
    // lastmod from the `article:modified_time` of each page
    sitemap({ serialize: serializeSitemap }),
  ],
  fonts: [
    { provider: fontProviders.google(), name: 'Inter', cssVariable: '--font-inter' },
    { provider: fontProviders.google(), name: 'Geist', cssVariable: '--font-geist' },
    { provider: fontProviders.google(), name: 'Geist Mono', cssVariable: '--font-geist-mono' },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
