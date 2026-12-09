# To Do

## Waiting on Sanchit (follow-up email sent 2026-09-10)

Blocks ② below until we hear back. GoDaddy access is no longer part of the ask — resolved independently (see ①/②).

- [ ] Confirmation StrideAide has full Microsoft 365 admin access, independent of the website.
- [ ] A specific scheduled date/time for the domain handoff (see ② for why this can't just be "whenever") — we're ready on our end whenever works for him.
- [ ] Whether he or Translead ever set up the `google-site-verification` record / a Search Console property for strideaide.com.
- [ ] Confirmation there are no other third-party accounts tied to the site/domain beyond what his handover email already listed.
- [ ] What to do with the old repo (`sanchitm2d2/webdev_strideaide`) after cutover — leave as is, archive, or transfer.

## ① Time-sensitive — done

- [x] **Renew `strideaide.com`** at GoDaddy before **2026-10-16**. Confirmed via WHOIS the expiry date matches (2026-10-16). Auto-renew is on, and Venkatesh validated the billing details on file (2026-09-10) so the auto-renewal will actually succeed.

## ② Domain & repo ownership transfer (from Sanchit's personal account to StrideAide-controlled org)

- [x] Create a StrideAide-controlled GitHub home for the site — done: private repo `strideAIde/strideaide-website`, full history migrated.
- [x] GoDaddy access — Venkatesh now has it (2026-09-10). Confirmed live DNS via public lookup: apex `A` records are `.108.153`/`.109.153`/`.111.153` (missing `.110.153`), `www` CNAME → `sanchitm2d2.github.io`, MX → Outlook/M365, TXT records include SPF (Outlook) and `MS=ms48270036` (M365 domain verification) — all confirmed live and must not be touched.
- [x] Add the missing GitHub Pages apex `A` record (`185.199.110.153`) alongside the existing three — done (2026-09-10). Note: first attempt used Name `www` instead of `@`, which GoDaddy correctly rejected as conflicting with the existing `www` CNAME; corrected to `@` and it saved fine.
- [x] Cutover done (2026-12-09): Sanchit released the custom domain from `sanchitm2d2/webdev_strideaide` and we claimed `www.strideaide.com` on `strideAIde/strideaide-website`. Checked from outside right after: www.strideaide.com serves our `main` (mailto contact link, no old form or social icons), http→https and strideaide.com→www redirects work, the Let's Encrypt certificate covers both names and is trusted, and both pages load with no broken images or script errors.
- [x] Made `strideAIde/strideaide-website` public (the GitHub Free plan only allows Pages on public repos) and enabled GitHub Pages (branch `main`, root `/`) on 2026-12-09. Test address https://strideaide.github.io/strideaide-website/ checked in a browser: both pages load with no broken images or errors.
- [x] **Enforce HTTPS** is ticked in the repo's Settings › Pages (2026-12-09).
- [x] Emailed Sanchit that the site is live, so he can archive his old copy (his step 11), 2026-12-09.
- [ ] Verify `strideaide.com` for the org: strideAIde org › Settings › Pages › Add a domain, add the TXT record GitHub shows in GoDaddy as a new row, then click Verify. Safe now that our repo holds the domain. This stops any other GitHub account from claiming it in future.
- [ ] Merge the Jekyll + Pages CMS PR (`feat/jekyll-pages-cms`). It was held back until the cutover because it loads files from the domain root, which shows unstyled pages at the `github.io/strideaide-website/` test address. Now that the site is served from www.strideaide.com, that no longer applies.
- [x] At GoDaddy: changed the `www` CNAME from `sanchitm2d2.github.io` to `strideaide.github.io` (2026-12-09, TTL ½ hour), ahead of Sanchit's release. This is safe because every `*.github.io` name resolves to the same four GitHub Pages IPs (185.199.108–111.153), and GitHub picks the site by which repo holds the custom domain, not by the CNAME target. Checked right after the change: all resolvers return the new value, and www.strideaide.com still serves Sanchit's version over HTTPS with no downtime.
  - **Do not touch MX, SPF, or the `MS=ms48270036` TXT record** — confirmed live, these run Microsoft 365 email.

## ③ Accounts to track down

- [ ] Identify who owns the `google-site-verification` TXT record (confirmed value: `6_cukG4VIBr_pVw0rHCUFDfopVrUnrQIaOWPHveli84`) / Google Search Console property for `strideaide.com`. Either take it over or drop the record. Asked Sanchit — see "Waiting on Sanchit" above.

## ④ Quick code fixes — done

- [x] BUG-1: Filled in the real favicon (`images/circle1.png`).
- [x] BUG-2: `<image>` → `<img>` in `aboutus.html`, plus descriptive `alt` text.
- [x] BUG-3, BUG-4, BUG-12, BUG-13, BUG-14: mismatched tags, invalid `<o>` tag, `user-scalable=no`, missing `lang="en"`, deprecated `<FONT>` tags — all fixed.
- [x] BUG-5: deduplicated `id="two"`; partially addressed the Next-arrow chain (see BUG-15 in `bugs.md` for what's left).
- [x] BUG-6: Replaced the dead form with a `mailto:info@strideaide.com` link.
- [x] BUG-7: Removed the 6 dead footer social icon links.
- [x] BUG-8: Deleted the empty `legal/privacy-policy` stray file.
- [x] BUG-9: Added a Privacy Policy link to the About page footer.
- [x] BUG-10: Added the HTML5UP attribution link to the homepage footer.
- [x] Removed unused stock photos `images/pic01.jpg`–`pic08.jpg` and the other junk files listed in `bugs.md` housekeeping section.

## ⑥ Deploy safeguards (in progress)

- [x] Add an automated PR check (`.github/workflows/pr-checks.yml` + `scripts/smoke-test.mjs`): loads every page headlessly and fails the PR on broken images, dead internal links/anchors, duplicate ids, or console errors. Already caught one real bug (BUG-16) before merge.
- [ ] Turn on branch protection on `main`: require a PR (no direct pushes — enforced by GitHub, not just by agreement) and require the smoke-test check to pass before merging.
- [ ] Decide on and enable GitHub Pages once ready. Note: `strideAIde` is on GitHub's Free plan, so a Pages site published from this private repo is still **publicly visible on the web** at its default URL, regardless of the repo's own visibility. Worth deciding whether that default-URL exposure is fine as a staging step ahead of the real domain cutover (②), or whether to wait.

## ⑤ Content & housekeeping (remaining)

- [ ] BUG-11: Review/rewrite the Privacy Policy so it matches what this marketing site actually does (currently written for the D-PoC clinical product); fix the Grievance Officer contact to use a domain address instead of Gmail. Needs your/legal input — not something to fix unilaterally.
- [ ] BUG-15 (mostly fixed by the Jekyll conversion): the product "Next" arrows are now generated in page order. One question remains: should the intro's arrow stop at "We're working to protect feet…" instead of skipping to the first product? See `bugs.md`.
- [ ] Decide on the remaining unreferenced files noted in `bugs.md` ("Housekeeping — deliberately left alone") — keep, use, or remove.

## ⑦ CMS rollout (after the Jekyll + Pages CMS PR merges)

- [ ] Connect Pages CMS: sign in at https://app.pagescms.org with GitHub, install the Pages CMS GitHub App on `strideAIde/strideaide-website`, then open the project and check that the Homepage, About Us and Contact & footer forms load.
- [ ] **Decide how CMS saves interact with branch protection (⑥).** Pages CMS saves by committing straight to the branch it's editing (`main`). If `main` requires PRs, either allow the Pages CMS app to bypass that rule, or have editors save to a `content` branch that someone merges by PR (safer, but slower to publish).
- [ ] Invite editors and share `docs/editing-content.md` with them.

## Optional / lower priority

- [ ] Independent secrets scan of full git history with a dedicated tool (e.g. `gitleaks`, `trufflehog`) if we want verification beyond the vendor's word. Our own ad-hoc grep pass was too noisy (false positives from base64-encoded image data embedded in SVGs) to be conclusive either way; vendor says he ran a full-history scan and found nothing.
