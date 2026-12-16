import { defineConfig } from 'vite';

// Two-pass static build (see scripts/prerender.mjs). The client pass bundles the stylesheet and
// fonts referenced by index.html; the SSR pass compiles src/entry-server.tsx so every page can be
// rendered to plain HTML at build time. No JavaScript ships to browsers.
export default defineConfig(({ isSsrBuild }) => ({
  build: {
    copyPublicDir: !isSsrBuild,
    // Keep every font a real file: the CSP has no data: font source, and files cache separately.
    assetsInlineLimit: 0,
  },
}));
