# StrideAide Website

Marketing website for **StrideAide Pvt. Ltd.**, live at [www.strideaide.com](https://www.strideaide.com).

StrideAide develops solutions to prevent diabetic foot complications and amputations — compliant, self-offloading therapeutic footwear and D-PoC (Digital Podiatry Clinic), a kiosk for early screening of diabetic foot conditions — in collaboration with the Indian Institute of Science (IISc) and the Karnataka Institute of Endocrinology (KIER).

## Structure

```
index.html      Homepage
aboutus.html    Mission, funding, team & advisors
legal/          Privacy policy
assets/         CSS, JS, fonts, brand assets
images/         Site imagery
CNAME           Custom domain for GitHub Pages
VERSION         Current site version
```

## Tech

Static HTML/CSS/JS — no build step, no package manager, no framework. Based on the "Landed" template by [HTML5 UP](http://html5up.net) (CCA 3.0, see `LICENSE.txt`); that license covers the template only, not StrideAide's own content, copy, or brand assets.

## Local development

Serve the directory with any static file server, e.g.:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deployment

Hosted on GitHub Pages. `CNAME` maps the custom domain `www.strideaide.com`; pushes to `main` deploy automatically.

## Versioning

The current version is tracked in `VERSION`. Bump it before opening a PR that changes site content or behavior.

## Ownership

Property of StrideAide Pvt. Ltd. Originally developed by Translead Medtech Pvt. Ltd.
