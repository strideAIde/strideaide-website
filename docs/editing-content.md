# Editing the website (no coding needed)

The website's text, images, products, news and team are edited in **Pages CMS**, a simple form-based editor in your browser. You never touch any code.

## Getting access (one time)

1. Ask the site admin to give you access. They will either invite you by email in Pages CMS, or add your GitHub account to the `strideAIde/strideaide-website` repository.
2. Go to **https://app.pagescms.org** and sign in (with the invite email link, or with **Sign in with GitHub**).
3. Open the **strideaide-website** project.

## What you can edit

The left sidebar shows:

| Sidebar item | What it controls |
|---|---|
| **Homepage** | Every section of the homepage, in the order they appear (see below) |
| **News posts** | The news articles. The homepage shows the three newest, and the News page lists them all |
| **Product pages** | One page per product (e.g. www.strideaide.com/products/d-poc.html), opened by the product's "Learn more" button |
| **Programme pages** | One page per programme (e.g. www.strideaide.com/programmes/praias.html), opened by the buttons of the PRAIAS van and Clinics network sections |
| **Impact** | The Impact page (www.strideaide.com/impact.html): page name, headline, intro, a row of big figures (as in Impact in numbers) and sections, edited like a product page |
| **Partner with us** | The Partner with us page (www.strideaide.com/partner-with-us.html), opened by the homepage's "Partner with us" buttons (top banner and Work with us): edited like the Impact page |
| **About Us** | Headings, Mission, Funding & Support, Research, **Team** (founders and advisors) |
| **Contact & footer (all pages)** | Contact email and phone, the header button text, the footer, and the Privacy Policy PDF |
| **Images** / **Documents** | Upload or replace pictures and PDFs |

The **Homepage** form has these sections, top to bottom:

| Section | What it is |
|---|---|
| **Top banner** | Background, logo, headline, sub-headline and buttons |
| **The problem** | Heading and a short paragraph |
| **Impact in numbers** | The row of big figures (e.g. "10,500+ patients screened") |
| **How it works** | The numbered steps (Screen, Stratify, Share, Follow up) |
| **Intro section (the human foot)** | The Leonardo da Vinci quote over the foot image |
| **Projects intro** | The heading above the products |
| **Products** | One section per product, with image, text and button |
| **PRAIAS van** | Heading, paragraph and an optional button |
| **Clinics network** | Heading, paragraph and an optional button |
| **Trust bar** | "Trusted and supported by" badges, each with an optional logo |
| **Testimonials** | Patient quotes (off until switched on) |
| **Partner paths** | "Work with us": the partner types and a button |
| **News** | The heading and button for the newest posts (the posts themselves are in **News posts**) |
| **Closing call to action** | The last section: heading, one line of text and buttons. The header's "Get In Touch" button scrolls here |

Change a field, then click **Save**. The live site at www.strideaide.com updates about **1–2 minutes** later. Refresh the page to see it, and press Ctrl+F5 if the old version is still showing.

## Common tasks

**Add a news post**
News posts → **Add an entry** → fill in:
- **Title** and **Date**. Posts are shown newest first by this date.
- **Type**: Clinic launch, PRAIAS stop, Event or Update. It's shown above the title.
- **Photo** (optional): the picture on the post's card and at the top of the post.
- **Summary** (optional): one or two sentences for the card. Leave it empty to use the start of the post.
- **Post**: the article itself. To add more photos inside it, use the editor's image button. To caption a photo, put the caption on the line directly under it in *italics*; it shows small and centred.

Then Save. The post gets its own page, and appears on the homepage and the News page. The homepage News section only shows once there is at least one post.

**Edit a product or programme page**
Product pages (or Programme pages) → click the page. The top of the page has the product name, tagline, headline, intro and image (with **Text side**, as on the homepage). It can also have a **Status** tag under the intro (e.g. "In development"; leave it empty once the product is available) and **Buttons at the top**. Under it, **Sections** are shown in order, each with a heading and any of:
- a **Paragraph**
- **Ticked points**: a ticked list, two columns on a desktop screen
- **Cards**: side by side, each with a title, an optional purple subtitle and an optional description
- **Buttons**

A section with only a heading stays hidden. Drag sections to reorder them.

To add a page for another product, click **Add an entry**. Its address comes from the product name (e.g. "StrideGPT" → /products/stridegpt.html). Then set that product's **Button link** on the homepage (Homepage → Products) to that address. A new programme page works the same way, at /programmes/<name>.html.

**Change a button's text or link**
Most sections with buttons have a **Button text** and a **Button link** field. A link can be:
- a page on this site, e.g. `aboutus.html`
- a full web address, e.g. `https://...`
- a PDF uploaded to **Documents** (e.g. a brochure), so the button downloads it
- a WhatsApp chat: `https://wa.me/` followed by the number with country code, digits only, e.g. `https://wa.me/919900265665`
- **empty**: for the banner, Partner paths and closing buttons, an empty link opens an email to the contact address, with the button text as the subject. For **PRAIAS van** and **Clinics network**, the button stays hidden until it has a link.

Changing the phone number in **Contact & footer** does not change the WhatsApp button; update its link too.

**Hide a section**
For The problem, Impact in numbers, How it works, PRAIAS van, Clinics network, Trust bar, Partner paths and News: empty the **heading** and Save. Fill it in again to bring the section back. The "Next" arrows skip hidden sections automatically.

**Change the figures, steps, badges or partner types**
Open the section → click an entry to edit it, **Add an entry** to add one, or drag to reorder.
- Five figures fit on one row on a desktop screen; four steps or partner types do.
- In the **Trust bar**, an item without a logo shows as an outlined text badge. Add a **Logo** and it shows the logo with the text under it.

**Change a product**
Homepage → Products → click the product → edit it → Save.
- To **add** a product, click **Add an entry** at the bottom of the list.
- To **reorder**, drag the products. Products appear down the page in this order.
- **Text side** sets which side of the page the text box sits on. Each product image is drawn for one side, so pick the side the picture leaves free. Reordering never changes it.
- **Image** is optional. Without one, the product shows as text only.

**Add or update a team member**
About Us → Team → Founders (or Advisors) → **Add an entry**, or click an existing person.
Photos should be square. They are shown as a small 90×90 circle.

**Replace an image**
Click the image field, then **Upload** a new picture (or pick one already uploaded) → Save.
Keep images under about 500 KB where possible, so the site stays fast. Photos from a phone are often several MB, so resize them first (about 1280 pixels wide is plenty).

**Turn on Testimonials**
Homepage → Testimonials → add at least one testimonial, with a name like "Patient, Bengaluru" → switch on **Show on the homepage** → Save. Only publish a quote with the person's consent.

**The enquiry form (Partner with us page)**
Partner with us → Enquiry form: the heading, the "I'm interested in" choices and the Send button text. The fields themselves are fixed. Enquiries are emailed through Web3Forms to the address its key was created with; the key is in Contact & footer → Enquiry form key. Without a key, the form opens the visitor's own email app with their answers, addressed to the contact email.

**Replace the Privacy Policy**
Contact & footer → Privacy policy (PDF) → upload the new PDF → Save.

## Formatting text

Some fields accept simple formatting. Where they do, the field description says so.

| You type | Shows as |
|---|---|
| `**human foot.**` | **human foot.** (bold) |
| `Who *we* are` | Who <span style="color:#696CFF">we</span> are (the purple word; only in fields marked for it) |

## If something looks wrong

Every save is recorded, so nothing is ever lost. Tell the site admin what you changed and when, and they can undo it in seconds.
