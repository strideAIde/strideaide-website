# To Do

## ① Time-sensitive

- [ ] **Renew `strideaide.com`** at GoDaddy before **2026-10-16**. Confirm auto-renew is on and the card on file is current. The same DNS zone carries Microsoft 365 email — if the domain lapses, mail goes down with the site.

## ② Domain & repo ownership transfer (from Sanchit's personal account to StrideAide-controlled org)

- [x] Create a StrideAide-controlled GitHub home for the site — done: private repo `strideAIde/strideaide-website`, full history migrated.
- [ ] Coordinate cutover timing with Sanchit — he must release the custom domain from his repo (`sanchitm2d2/webdev_strideaide`) before ours can claim `www.strideaide.com` (GitHub only lets one repo hold a custom domain at a time). Expect a few minutes of downtime during the swap.
- [ ] Once released: enable GitHub Pages on `strideAIde/strideaide-website` (branch `main`, root `/`), set the custom domain, wait for GitHub's DNS check, then turn on **Enforce HTTPS** once the new cert issues (can take up to an hour).
- [ ] At GoDaddy: change the `www` CNAME from `sanchitm2d2.github.io` to `<strideAIde-account>.github.io`.
  - Leave the apex `A` records alone (GitHub's Pages IPs are shared across all users). Optionally add the missing `185.199.110.153` — not urgent.
  - **Do not touch MX, SPF, or MS= records** — that's the email configuration in the same zone.

## ③ Accounts to track down

- [ ] Identify who owns the `google-site-verification` TXT record / Google Search Console property for `strideaide.com`. Either take it over or drop the record.

## ④ Quick code fixes

- [ ] BUG-1: Fill in the real favicon (`index.html:12`, `aboutus.html:13`).
- [ ] BUG-2: `<image>` → `<img>` in `aboutus.html` (lines 154, 159, 164, 190, 197) — check real-browser rendering first (see bugs.md note) before treating as urgent.
- [ ] BUG-6: Wire up the contact form (e.g. Formspree or similar) or replace it with a plain `mailto:` link.
- [ ] BUG-7: Fix or remove the 6 dead footer social icon links.
- [ ] BUG-8: Delete the empty `legal/privacy-policy` stray file.
- [ ] BUG-9: Add a Privacy Policy link to the About page footer.
- [ ] BUG-10: Add the HTML5UP attribution link to the homepage footer.

## ⑤ Content & housekeeping

- [ ] BUG-11: Review/rewrite the Privacy Policy so it matches what this marketing site actually does (currently written for the D-PoC clinical product); fix the Grievance Officer contact to use a domain address instead of Gmail.
- [ ] Remove unused stock photos `images/pic01.jpg`–`pic08.jpg`.
- [ ] Remove other junk files listed in `bugs.md` housekeeping section.

## Optional / lower priority

- [ ] Independent secrets scan of full git history with a dedicated tool (e.g. `gitleaks`, `trufflehog`) if we want verification beyond the vendor's word. Our own ad-hoc grep pass was too noisy (false positives from base64-encoded image data embedded in SVGs) to be conclusive either way; vendor says he ran a full-history scan and found nothing.
