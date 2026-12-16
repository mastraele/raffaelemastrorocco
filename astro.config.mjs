import { defineConfig } from 'astro/config';
// Per GitHub Pages: impostare `site` (e `base` se il repo non è <utente>.github.io)
export default defineConfig({
  site: 'https://raffaelemastrorocco.com',
  build: { inlineStylesheets: 'always', format: 'file' },
});
