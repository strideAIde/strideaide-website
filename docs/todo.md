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
- [ ] Coordinate cutover timing with Sanchit — he must release the custom domain from his repo (`sanchitm2d2/webdev_strideaide`) before ours can claim `www.strideaide.com` (GitHub only lets one repo hold a custom domain at a time). Expect a few minutes of downtime during the swap. Blocked on his reply — see "Waiting on Sanchit" above.
- [ ] Once released: enable GitHub Pages on `strideAIde/strideaide-website` (branch `main`, root `/`), set the custom domain, wait for GitHub's DNS check, then turn on **Enforce HTTPS** once the new cert issues (can take up to an hour).
- [ ] At GoDaddy: change the `www` CNAME from `sanchitm2d2.github.io` to `<strideAIde-account>.github.io`. Only do this within the coordinated window with Sanchit above — not before, and not in isolation (would break the live site immediately since nothing on our side claims the domain yet).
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
- [ ] BUG-15: Decide the intended order of the homepage's scroll sections and fix the "Next" arrow chain to match (see `bugs.md` for the specifics of what's currently backward/skipped).
- [ ] Decide on the remaining unreferenced files noted in `bugs.md` ("Housekeeping — deliberately left alone") — keep, use, or remove.

## Optional / lower priority

- [ ] Independent secrets scan of full git history with a dedicated tool (e.g. `gitleaks`, `trufflehog`) if we want verification beyond the vendor's word. Our own ad-hoc grep pass was too noisy (false positives from base64-encoded image data embedded in SVGs) to be conclusive either way; vendor says he ran a full-history scan and found nothing.
