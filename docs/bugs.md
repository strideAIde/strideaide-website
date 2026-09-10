# Bugs

Known defects in the site as inherited from the previous vendor (Translead Medtech / Sanchit). Status is `Open` until a fix is committed and merged.

| ID | Status | Found by | Location | Issue |
|----|--------|----------|----------|-------|
| BUG-1 | Open | Us | `index.html:12`, `aboutus.html:13` | `<link rel="icon" href="icon_path" type="image/icon type">` — placeholder never filled in, no favicon loads. |
| BUG-2 | Open | Vendor | `aboutus.html:154,159,164,190,197` | `<image src=...>` used instead of `<img>` for 5 of 7 team/advisor photos. **Note:** vendor says these "don't render at all" — that's likely wrong for real browsers. HTML5's parsing spec special-cases a start tag named `image` and rewrites it to `img`, so Chrome/Firefox/Safari should render these fine via that legacy fixup. Still worth fixing since `<image>` isn't valid HTML and shouldn't be relied on — verify in an actual browser before treating this as a visual bug. |
| BUG-3 | Open | Us | `index.html:64` | `<h1>` opened, closed with `</h3>` — mismatched tag. |
| BUG-4 | Open | Us | `aboutus.html:194` | `<o>Geelong, Australia</p>` — invalid tag, mismatched with `</p>`. |
| BUG-5 | Open | Us | `index.html:153,185` | Two different `<section>`s both use `id="two"` — invalid HTML; the `#two` anchor/scroll-nav link only ever reaches the first one. |
| BUG-6 | Open | Us + Vendor | `index.html` "Get in touch" form | `<form method="post" action="#">` — submits back to the page and silently discards the email address. No backend, no mailto, nothing stored, nobody notified. |
| BUG-7 | Open | Us + Vendor | `index.html` & `aboutus.html` footers | All 6 social icons (Twitter, Facebook, LinkedIn, Instagram, GitHub, Email) link to `href="#"` — dead links. |
| BUG-8 | Open | Us + Vendor | `legal/privacy-policy` | 2-byte empty file. Not linked from anywhere, but publicly reachable by direct URL on GitHub Pages. Safe to delete. |
| BUG-9 | Open | Vendor | `aboutus.html` footer | No Privacy Policy link on the About page (only the homepage footer has one) — inconsistent. |
| BUG-10 | Open | Vendor | `index.html` footer | Missing "Landed by HTML5UP" template attribution link (About page footer has it, homepage doesn't). Template is CC BY 3.0, which requires visible credit — homepage is technically out of compliance. |
| BUG-11 | Open | Vendor | `legal/Privacy-Policy_StrideAIde.pdf` | Content mismatch: policy describes the D-PoC clinical platform (health data, photos, test results, chatbot interactions), but this marketing site collects none of that (no analytics/cookies/trackers, form data is discarded per BUG-6). Also lists a Gmail address as Grievance Officer contact rather than a domain address — worth reviewing given it's a statutory publication. |
| BUG-12 | Open | Us | `index.html`, `aboutus.html` (`<meta viewport>`) | `user-scalable=no` disables pinch-zoom — accessibility issue (WCAG 1.4.4). |
| BUG-13 | Open | Us | `index.html`, `aboutus.html` | No `lang="en"` on `<html>`. |
| BUG-14 | Open | Us | `index.html`, `aboutus.html` | Deprecated `<FONT>` tags used for color/size instead of CSS. |

## Housekeeping (unused/junk files, not bugs but worth clearing)

- `assets/test.txt`, `images/test.txt` — literal placeholder "test" files.
- `images/logo2`, `images/mission` — extensionless duplicate PNGs of `logo2.png` / `mission.png`.
- `assets/webfonts/Plus_Jakarta_Sans.zip` — duplicate of the already-extracted `Plus_Jakarta_Sans/` folder.
- `images/Team/*.jpeg` — unused duplicates; only the `.png` versions are referenced in HTML.
- `images/Images/kiosk1.png`, `images/Images/mission.png` — near-duplicates of the top-level `images/` versions.
- `images/pic01.jpg` – `pic08.jpg` — unused HTML5UP template stock photos (confirmed via grep, zero references in any HTML file).
