// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Fully static build. Canonical apex is directiveforge.com; the operator cuts the
// apex over at the review gate — preview deploys stay on their Vercel preview URL.
export default defineConfig({
  site: 'https://directiveforge.com',
  trailingSlash: 'never',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'always',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
});
