import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// `vite build --mode pages` produces a plain static site for GitHub Pages:
// no Cloudflare worker, and assets served from the repository sub-path
// (https://<user>.github.io/<repo>/). Set GH_PAGES_BASE for a custom domain.
//
// `vite build --mode standalone --outDir dist-standalone` builds the same
// static site with relative asset paths; scripts/build-standalone.mjs then
// inlines everything into one index.html that opens from a double-click.
export default defineConfig(({ mode }) => {
  const pages = mode === 'pages'
  const standalone = mode === 'standalone'
  const staticMode = pages || standalone
  const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? ''
  const repoBase = repo && !repo.endsWith('.github.io') ? `/${repo}/` : '/'

  return {
    base: standalone
      ? './'
      : pages
        ? (process.env.GH_PAGES_BASE ?? repoBase)
        : '/',
    plugins: [react(), tailwindcss(), ...(staticMode ? [] : [cloudflare()])],
    server: { port: 5173, strictPort: false },
  }
})
