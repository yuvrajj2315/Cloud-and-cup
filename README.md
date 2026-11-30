# Cloud & Cup — website

A student café research microsite for Cloud & Cup (UPES School of Business).

## Open it right now

Double-click **`index.html`**. That is the finished website: JavaScript, CSS and fonts are
built into the single file, and the images sit next to it in `images/`. It needs no server,
no install and no internet connection.

> If your browser shows a blank page, check that `images/` and `favicon.svg` sit in the same
> folder as `index.html`.

## Put it online with GitHub Pages (no build, no commands)

1. Create a new repository on GitHub (for example `cloud-and-cup`).
2. Upload the **contents** of this folder — `index.html`, `images/`, `favicon.svg`,
   `.nojekyll` — to the top level of the repository. Do not upload the `.zip` itself.
   (`source-project/` is optional; it only holds the editable source.)
3. Repository → **Settings → Pages** → **Build and deployment** → **Source: Deploy from a branch**
   → Branch **`main`**, folder **`/ (root)`** → **Save**.
4. Wait about a minute. The site appears at
   `https://<your-username>.github.io/<repository-name>/`.

Everything uses relative paths, so it works at the repository sub-path without any code
changes. If you name the repository `<your-username>.github.io`, it serves at the root URL.

## Editing the site

`source-project/` is the same site as an editable project (React + TypeScript + Vite):

```bash
cd source-project
bun install          # or: npm install
bun run dev          # local development server
bun run build:pages  # static build for GitHub Pages (output: dist/)
```

`source-project/.github/workflows/deploy.yml` can publish `dist/` automatically on push if
you upload `source-project/` as the repository root instead.

## What is in the research

15 student responses from a preliminary survey, 10 operational variables, and three nearby
competitors (Bistro 57, The Coffee Dose, Slice & Dice — reported benchmark prices that still
need physical verification). All findings from the 15 responses are labelled preliminary
hypotheses, AI-validation evidence and the integrity log are placeholders, and the payback
figures are illustrative rather than forecasts.
