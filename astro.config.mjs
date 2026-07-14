// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Fully static build. Canonical host is www.directiveforge.com — production serves
// www and the apex directiveforge.com 308-redirects to it, so sitemap + canonical +
// OG must all be www (Base.astro reads Astro.site, so this value is the one source).
export default defineConfig({
  site: 'https://www.directiveforge.com',
  trailingSlash: 'never',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'always',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
});
