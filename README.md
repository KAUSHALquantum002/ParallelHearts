# Parallel Hearts

The story site lives in `artifacts/our-story` and is deployed to GitHub Pages
automatically whenever `main` is updated.

## Local development

```sh
pnpm install
pnpm --filter @workspace/our-story dev
```

Open <http://localhost:5173>.

## GitHub Pages

In the repository on GitHub, open **Settings → Pages** and set **Source** to
**GitHub Actions**. Push to `main` (or run the workflow manually from the
Actions tab) to publish the site.

The published project URL is:

<https://kaushalquantum002.github.io/ParallelHearts/>

GitHub Pages cannot run the original database API. Margin notes are therefore
stored in the visitor's browser and remain private to that browser/device.
They are removed if that browser's site data is cleared.
