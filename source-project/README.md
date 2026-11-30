# Cloud & Cup — source project

The editable React + TypeScript + Vite project behind the published site.

```bash
bun install          # or: npm install
bun run dev          # local dev server (Vite)
bun run typecheck    # TypeScript check
bun run build:pages  # static build for GitHub Pages -> dist/
bun run build        # Cloudflare/Sites build
bun run build:standalone  # single-file page in standalone/index.html
```

`index.html` here is the Vite entry and only works through the dev server or a build.
To open the site without any tooling, use the prebuilt `index.html` in the folder above.

`.github/workflows/deploy.yml` builds and publishes `dist/` on every push to `main`
when this folder is the repository root.

Research note: the 15-response findings are preliminary hypotheses; AI-validation
evidence, the integrity log, team names and payback figures are placeholders.
