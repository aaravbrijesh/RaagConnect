import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/supabase/vite";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mcpPlugin(), mode === "development" && componentTagger(), VitePWA({
    registerType: 'autoUpdate', injectRegister: null, devOptions: { enabled: false },
    manifest: { name: 'Raag Connect — Learn & Practice', short_name: 'Raag Connect', start_url: '/', display: 'standalone', theme_color: '#fffaf2', background_color: '#fffaf2', icons: [{ src: '/practice-icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }] },
    workbox: { navigateFallback: null, maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, globPatterns: ['**/*.{js,css,html,svg,png,ico}'], runtimeCaching: [
      { urlPattern: ({ request, url }) => request.mode === 'navigate' && !url.pathname.startsWith('/~oauth') && !/^\/(login|register|settings|admin|teacher|class-hub|parent|recordings|\.lovable)/.test(url.pathname), handler: 'NetworkFirst', options: { cacheName: 'raag-pages', networkTimeoutSeconds: 5 } },
      { urlPattern: ({ url, sameOrigin }) => sameOrigin && /\/assets\/.+-[A-Za-z0-9_-]+\.(js|css)$/.test(url.pathname), handler: 'CacheFirst', options: { cacheName: 'raag-assets' } }
    ] }
  })].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
