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

Submitted comments are collected publicly in [STORY_NOTES.md](./STORY_NOTES.md).
Each entry links back to the exact chapter where the note was made. GitHub
sign-in and confirmation on the new Issue page are required to submit one.

GitHub Pages cannot run the original database API, so a local copy of each
margin note is also stored in the visitor's browser. That copy is private to
the browser/device and is removed if its site data is cleared.

The password screen is a visual privacy curtain only. Because GitHub Pages is
static hosting, it does not prevent someone technical from inspecting the
published files.
