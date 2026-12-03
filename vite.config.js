import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from the /demo/ sub-folder (e.g. https://example.com/demo/).
// To change it, update `base` here and the paths in public/.htaccess, public/_redirects and vercel.json.
export default defineConfig({
  plugins: [react()],
  base: '/demo/',
});
