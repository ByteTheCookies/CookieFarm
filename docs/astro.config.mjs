// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';
import fumadocs from '@fumadocs/astro';
import { remarkSteps } from '@fumadocs/satteri/remark-steps';

export default defineConfig({
  site: 'https://cookiefarm.bytethecookies.org',
  // pages are prerendered, only `prerender = false` routes (feedback, install.sh) need the server
  adapter: node({ mode: 'standalone' }),
  integrations: [
    fumadocs({
      components: './src/components/mdx.tsx',
      mdastPlugins: [remarkSteps()],
      lastModified: true,
    }),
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
