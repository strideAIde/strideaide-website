# Done

Reverse chronological log of completed work.

## 2026-09-10

- Opened PR #3 ("quick cleanup"): fixed BUG-1 through BUG-10, BUG-12, BUG-13, BUG-14 (favicon, `<image>`→`<img>`, mismatched/invalid tags, duplicate section id, dead contact form → mailto link, dead footer social icons removed, missing Privacy Policy/HTML5UP attribution links added, `user-scalable=no` removed, `lang="en"` added, `<FONT>` tags replaced with CSS) per your decisions on the favicon source, mailto fallback, and removing the social icons. Also deleted the confirmed-unused junk/duplicate files from `bugs.md`'s housekeeping list. Verified with a real headless-Chromium render (Playwright) of both pages before committing — no broken images, no console errors, accent-color/scroll-reveal animation confirmed unchanged.
- Answered a question on zero-downtime deployment: clarified nothing is live yet from the new repo (GitHub Pages isn't enabled there — blocked on the domain handoff in todo ②), so current PRs carry no production risk; for after cutover, recommended local-render verification before merge plus fast-revert as the safety net, since GitHub Pages deploys are already atomic.
- Reviewed handover email from vendor (Sanchit / Translead Medtech): confirmed several of our own findings (favicon placeholder, dead contact form, dead footer social links, empty `legal/privacy-policy`), and surfaced new items — domain renewal deadline (2026-10-16), domain/repo ownership transfer plan, unknown Google Search Console owner, Privacy Policy content mismatch, missing HTML5UP attribution on homepage, unused `pic01–08.jpg` stock photos. Logged everything in `bugs.md` / `todo.md`.
- Ran a full code scan of the inherited site (`index.html`, `aboutus.html`, JS bundles, file tree). No secrets or malicious code found in the working tree; found HTML bugs, dead links, and junk/duplicate files — logged in `bugs.md`.
- Opened and merged PR #1 ("v0.1.0 — Add .gitignore, VERSION, and README") against `main`: added `.gitignore` (ignoring `images/Poster.zip`, `.DS_Store`), added `VERSION` file starting at `0.1.0`, replaced placeholder `README.txt` with a proper `README.md`.
- Established workflow going forward: no direct pushes to `main` — always branch + PR, merge on agreement.
- Renamed local project folder `strideaide-webpage` → `strideaide-website`.
- Migrated the repo: pushed full existing git history from the old third-party-owned repo (`sanchitm2d2/webdev_strideaide`) to the new StrideAide-owned repo (`strideAIde/strideaide-website`, private), and repointed `origin` accordingly.
