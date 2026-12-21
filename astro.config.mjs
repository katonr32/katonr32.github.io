import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://katonr32.github.io',
  trailingSlash: 'always',
  // The printable CV is linked from the site but is a duplicate of the About page for search.
  integrations: [sitemap({ filter: (page) => !page.endsWith('/cv/') })],
});
