// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://sloanthomas.com',

  fonts: [
    {
      name: 'Fraunces',
      cssVariable: '--font-display',
      provider: fontProviders.fontsource(),
      // One variable file covers every weight, so bold text uses the real bold
      weights: ['100 900'],
    },
    {
      name: 'DM Sans',
      cssVariable: '--font-body',
      provider: fontProviders.fontsource(),
      weights: ['100 900'],
    },
    {
      name: 'Space Mono',
      cssVariable: '--font-mono',
      provider: fontProviders.fontsource(),
      weights: [400, 700],
    },
  ],

  vite: {
    plugins: [tailwindcss()]
  },

  // The one-pager is noindex, so keep it out of the sitemap too
  integrations: [sitemap({ filter: (page) => !page.includes('/diagnostic') })]
});