import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// MathJax (mathjax-full) reads its own version through `eval('require')` unless
// PACKAGE_VERSION is defined at build time. Browsers have no `require`, so without
// this the app throws on startup and every page is blank. The value itself is only
// informational.
const mathjaxDefine = { PACKAGE_VERSION: JSON.stringify('3.2.1') };

// base: './' keeps asset paths relative, so the built site works whether you open
// it locally or host it under a subpath (e.g. a GitHub Pages project page).
export default defineConfig({
  plugins: [react()],
  base: './',
  define: mathjaxDefine,
  // `define` does not reach the dev server's pre-bundled dependencies, so repeat it.
  optimizeDeps: { esbuildOptions: { define: mathjaxDefine } },
});
