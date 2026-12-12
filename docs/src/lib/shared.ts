import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'CookieFarm';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'ByteTheCookies',
  repo: 'CookieFarm',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  return getImageUrl([...page.slugs, 'image.webp'], page.locale);
}
