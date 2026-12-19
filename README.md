# StrideAide Website

Marketing website for **StrideAide Pvt. Ltd.**, live at [www.strideaide.com](https://www.strideaide.com).

StrideAide develops solutions to prevent diabetic foot complications and amputations — compliant, self-offloading therapeutic footwear and D-PoC (Digital Podiatry Clinic), a kiosk for early screening of diabetic foot conditions — in collaboration with the Indian Institute of Science (IISc) and the Karnataka Institute of Endocrinology and Research (KIER).

## Structure

```
_data/            Site content (edited via Pages CMS):
  home.yml          Homepage text, images, products, testimonials
  about.yml         About Us text, mission, funding, research, team
  site.yml          Contact details & footer (all pages)
_layouts/         Shared page shell (head, header/nav, footer, scripts)
_includes/        Small template helpers
index.html        Homepage template
aboutus.html      About Us template
.pages.yml        Pages CMS editing forms
_config.yml       Jekyll config (incl. files excluded from the public site)
legal/            Privacy policy
assets/           CSS, JS, fonts, brand assets
images/           Site imagery (CMS uploads land here)
CNAME             Custom domain for GitHub Pages
VERSION           Current site version
```

## Tech

[Jekyll](https://jekyllrb.com) static site, built by GitHub Pages; there's no framework or JS build step. Content lives in `_data/*.yml` and is edited through [Pages CMS](https://pagescms.org) (see [`docs/editing-content.md`](docs/editing-content.md) for the editor guide). Markup lives in `_layouts/` and the page templates.

Based on the "Landed" template by [HTML5 UP](http://html5up.net) (CCA 3.0, see `LICENSE.txt`); that license covers the template only, not StrideAide's own content, copy, or brand assets.

## Local development

Preview with Docker (no Ruby install needed). The build uses the same Jekyll gems GitHub Pages uses:

```
docker compose up
```

Then open http://localhost:4000. The site rebuilds automatically when you save a file. The first start takes a few minutes while the gems install; later starts are fast. Stop it with `docker compose down`.

Smoke test (broken images, dead links, duplicate ids, console errors, leaked template code). It runs against the built `_site/`:

```
docker compose run --rm site bundle exec jekyll build
npm ci && npx playwright install chromium   # first time only
npm test
```

## Deployment

Hosted on GitHub Pages (deploy from branch `main`, root `/`), which builds the Jekyll site on every push. `CNAME` maps the custom domain `www.strideaide.com`. Saving in Pages CMS commits to `main`, so content edits go live in about 1–2 minutes.

## Versioning

The current version is tracked in `VERSION`. Bump it before opening a PR that changes site content or behavior.

## Ownership

Property of StrideAide Pvt. Ltd. Originally developed by Translead Medtech Pvt. Ltd.
