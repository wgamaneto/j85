# Garagem J85 — Dual

The public site uses the approved Dual design, with Garagem J85 and Aroma 85 logos side by side in the top-left header. The evaluation switcher is omitted on the official domain.

## Build

Run `node scripts/build-dual.mjs` with Node.js 24. It generates ten HTML pages, referenced media, a sitemap, robots.txt and a 404 page in `dist/`. It checks headings, assets, internal routes and fragment links before succeeding. No dependency installation is required for this static build.

The editable page content and renderers are in `src/dual/`; styles and browser interactions are in `public/concepts.css` and `public/concepts.js`. Legacy Next.js source remains in the repository but is not included in the production output.

## Release and recovery

Vercel project: `garagemj85` (`prj_FqMCuG3RhIsL6P5KxYKv1xQAa68n`), team `wgamanetos-projects`. Canonical domain: https://www.garagemj85.com.br .

Before the Dual release, production used commit `f7f68824de8127733306d688d1c7137bdd1f03d2` and deployment `dpl_AvppDZ8rTnC3YxzFXntc31cj6gFa`. The branch `backup/pre-dual-20261129` preserves that source. Vercel can roll back to that previous deployment without rebuilding it. To restore the repository as well, revert the Dual release commit rather than force-pushing main.
