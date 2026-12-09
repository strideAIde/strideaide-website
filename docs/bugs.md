# Bugs

Known defects in the site as inherited from the previous vendor (Translead Medtech / Sanchit). Status is `Open` until a fix is committed and merged.

| ID | Status | Found by | Location | Issue |
|----|--------|----------|----------|-------|
| BUG-1 | Fixed | Us | `index.html:12`, `aboutus.html:13` | `<link rel="icon" href="icon_path" type="image/icon type">` — placeholder never filled in, no favicon loads. Fixed: now points to `images/circle1.png`. |
| BUG-2 | Fixed | Vendor | `aboutus.html:154,159,164,190,197` | `<image src=...>` used instead of `<img>` for 5 of 7 team/advisor photos. Verified in a real (headless Chromium) render that these actually displayed fine even before the fix, confirming the HTML5 parser's legacy `image`→`img` rewrite — vendor's "don't render at all" claim doesn't hold for real browsers. Fixed anyway since `<image>` isn't valid HTML; also added descriptive `alt` text. |
| BUG-3 | Fixed | Us | `index.html:64` | `<h1>` opened, closed with `</h3>` — mismatched tag. Also dropped the invalid `FONT SIZE=80` in the same rewrite. |
| BUG-4 | Fixed | Us | `aboutus.html:194` | `<o>Geelong, Australia</p>` — invalid tag, mismatched with `</p>`. Fixed to `<p>`, matching the other advisor entries. |
| BUG-5 | Fixed | Us | `index.html:153,185` | Two different `<section>`s both use `id="two"` — invalid HTML; the `#two` anchor/scroll-nav link only ever reached the first one, so "Foot 2.0" was unreachable via the Next-arrow chain. Fixed: second section renamed to `id="two-b"`, its Next-arrow now points to `#five` (the next section in document order) instead of looping back to `#three`. See BUG-15 for the rest of the Next-arrow chain, which is still inconsistent. |
| BUG-6 | Fixed | Us + Vendor | `index.html` "Get in touch" form | `<form method="post" action="#">` — submitted back to the page and silently discarded the email address. Replaced with a `mailto:info@strideaide.com` link per your call — no third-party form service required. A real backend (e.g. Formspree) is still a future upgrade if you want submissions captured. |
| BUG-7 | Fixed | Us + Vendor | `index.html` & `aboutus.html` footers | All 6 social icons (Twitter, Facebook, LinkedIn, Instagram, GitHub, Email) linked to `href="#"`. Removed per your call — no active accounts exist yet. |
| BUG-8 | Fixed | Us + Vendor | `legal/privacy-policy` | 2-byte empty file. Deleted. |
| BUG-9 | Fixed | Vendor | `aboutus.html` footer | No Privacy Policy link on the About page (only the homepage footer had one). Added, matching the homepage. |
| BUG-10 | Fixed | Vendor | `index.html` footer | Missing "Landed by HTML5UP" template attribution link (About page footer had it, homepage didn't). Added to the homepage footer for CC BY 3.0 compliance. |
| BUG-11 | Open | Vendor | `legal/Privacy-Policy_StrideAIde.pdf` | Content mismatch: policy describes the D-PoC clinical platform (health data, photos, test results, chatbot interactions), but this marketing site collects none of that (no analytics/cookies/trackers, form data is discarded per BUG-6, which is now moot since the form itself is gone). Also lists a Gmail address as Grievance Officer contact rather than a domain address — worth reviewing given it's a statutory publication. Needs your/legal review, not something to fix unilaterally. |
| BUG-12 | Fixed | Us | `index.html`, `aboutus.html` (`<meta viewport>`) | `user-scalable=no` disabled pinch-zoom — accessibility issue (WCAG 1.4.4). Removed. |
| BUG-13 | Fixed | Us | `index.html`, `aboutus.html` | No `lang="en"` on `<html>`. Added. |
| BUG-14 | Fixed | Us | `index.html`, `aboutus.html` | Deprecated `<FONT>` tags used for color/size instead of CSS. Replaced with `<span style="color:...">`; verified in a real render that the accent color and scroll-reveal animation still work identically to before. |
| BUG-15 | Mostly fixed | Us | `index.html` "Next" scroll-arrows | **Update (Jekyll conversion):** product sections are now generated from `_data/home.yml`, and each "Next" arrow points to the following section in page order (last product → contact), so the backward jump is gone whatever order editors put the products in. Still open: the intro (`#one`) arrow skips the "We're working to protect feet…" heading (`#four`) and goes straight to the first product, the same as before. **Original report:** | Beyond the duplicate-id issue in BUG-5, the "Next" arrow chain doesn't follow document order: section `one`'s arrow jumps straight to `two` (compliant footwear), skipping over section `four` ("working to protect feet...") which sits between them in the DOM and has no arrow pointing to it; section `three` (D-PoC)'s arrow points to `#four`, which is *earlier* in the page, so clicking Next there jumps backward. This looks like leftover breakage from a past section reorder. Left alone for now — fixing it means deciding the intended narrative order of these sections, which is a content call, not ours to make unilaterally. |
| BUG-16 | Fixed | Automated smoke test | `aboutus.html:143,175` | Two different `<section>`s (Founders, Advisors) both used `id="four"` — same class of invalid-HTML/duplicate-id bug as BUG-5. Caught by the new `scripts/smoke-test.mjs` CI check before it ever reached a human review. Fixed: second section renamed to `id="four-b"` (nothing linked to it, so no other reference needed updating). |

## Housekeeping (unused/junk files) — done

- `assets/test.txt`, `images/test.txt` — literal placeholder "test" files. Deleted.
- `images/logo2`, `images/mission` — extensionless duplicate PNGs of `logo2.png` / `mission.png`. Deleted.
- `assets/webfonts/Plus_Jakarta_Sans.zip` — duplicate of the already-extracted `Plus_Jakarta_Sans/` folder. Deleted.
- `images/Team/*.jpeg`/`.jpg` — unused duplicates; only the `.png` versions are referenced in HTML. Deleted.
- `images/Images/kiosk1.png`, `images/Images/mission.png`, `images/Images/mission` — near-duplicates of the top-level `images/` versions. Deleted.
- `images/pic01.jpg` – `pic08.jpg` — unused HTML5UP template stock photos (confirmed via grep, zero references in any HTML file). Deleted.

## Housekeeping — deliberately left alone

- `images/Images/` still holds several `.webp`/`.png` files (`digitalfoot1.webp`, `foot_ai1/2.*`, `footai.webp`, `footwear1.*`, `kiosk2.webp`) that aren't referenced in current HTML either. These look like a drafted (possibly in-progress) image-optimization pass rather than pure junk, so left in place pending your call.
- `images/drawing-1.svg`, `path4.png`, `rect1.png`/`.svg`, `banner.jpg`, `IISc.webp`, `mission.svg` — unreferenced but plausibly source/decorative assets, not confirmed junk. Left alone.
- `assets/strideAIde/LogoGIF.gif`, `assets/strideAIde/strideAide Brand Guidelines.pdf` — brand source assets per the vendor's handover email, intentionally kept even though unused in HTML.
