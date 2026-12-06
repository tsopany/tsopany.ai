# tsopany.ai

Website for **TsopanyAI**, served at [tsopany.ai](https://tsopany.ai).

A static [Nuxt 4](https://nuxt.com) site, prerendered and hosted on GitHub Pages.

> **Status:** single landing page. Download links and the version come from the latest published release of [tsopany/ai](https://github.com/tsopany/ai/releases).

## Requirements

- Node.js 24
- pnpm (enabled with `corepack enable`; the version is pinned in `package.json`)

## Getting started

```bash
pnpm install
pnpm dev
```

The dev server runs on <http://localhost:4000>.

## Scripts

| Command         | What it does                                                         |
|-----------------|----------------------------------------------------------------------|
| `pnpm dev`      | Start the dev server on port 4000                                    |
| `pnpm build`    | Build for production                                                 |
| `pnpm pages`    | Build the static site for GitHub Pages into `.output/public`         |
| `pnpm demo`     | Serve the built `.output/public` locally                             |
| `pnpm deploy`   | Push `.output/public` to the `gh-pages` branch (manual deploy)       |
| `pnpm generate` | Prerender the site                                                   |
| `pnpm preview`  | Preview the production build                                         |
| `pnpm l`        | Interactively update dependencies to their latest versions           |

## Project structure

```
app/
  app.vue            root component (renders the current page)
  assets/css/main.css  global styles (body, links)
  components/RobotMark.vue  the TsopanyAI robot logo
  pages/index.vue    the landing page
public/
  CNAME              custom domain for GitHub Pages (tsopany.ai)
  favicon.ico
nuxt.config.ts       Nuxt config (github_pages preset, dev port, head)
.github/workflows/
  deploy.yml         build and deploy to GitHub Pages
```

## Deployment

Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). It installs with pnpm, runs `pnpm pages` and deploys `.output/public` to GitHub Pages. It can also be started by hand from the Actions tab.

One-time setup:

1. In the repository, go to **Settings → Pages** and set the source to **GitHub Actions**.
2. Point the `tsopany.ai` DNS at GitHub Pages (`A` records for the apex domain, as described in [GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)).
3. Once the certificate is issued, enable **Enforce HTTPS**.

`pnpm deploy` is an alternative for manual deploys. GitHub only serves the `gh-pages` branch if the Pages source is set to that branch instead of GitHub Actions.

## License

See [LICENSE](LICENSE).
