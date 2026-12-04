import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://medviedievplaton.github.io',
  base: '/versalo/',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'always',
  },
});
