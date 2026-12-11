// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

const isProd = process.env.CF_PAGES_BRANCH === 'main';
const SITE_URL = isProd
  ? 'https://webchargedsolutions.com'
  : (process.env.CF_PAGES_URL || 'https://webchargedsolutions.com');

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,

  adapter: cloudflare({ imageService: 'passthrough' }),
  session: false,

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()],

  markdown: { syntaxHighlight: false },
});