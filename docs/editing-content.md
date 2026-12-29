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
| **Product pages** | One page per product (e.g. www.strideaide.com/products/d-poc.html). Each one also makes the product's card on the homepage and its entry in the Products menu |
| **Programme pages** | One page per programme (e.g. www.strideaide.com/programmes/praias.html), opened by the buttons on the homepage's Where we work cards and from the Programmes menu |
| **Impact** | The Impact page (www.strideaide.com/impact.html): page name, headline, intro, a row of big figures (the homepage's Impact in numbers shows the first few) and sections, edited like a product page |
| **Partner with us** | The Partner with us page (www.strideaide.com/partner-with-us.html), opened by the homepage's "Partner with us" buttons (top banner and Work with us): edited like the Impact page |
| **Resources page** / **Resources** | The Resources page for patients (www.strideaide.com/resources.html): its headline, intro and the note shown under every resource; its sections (e.g. Daily foot-care tips, Warning signs); and the resources themselves, each with its own page and a card on the Resources page |
| **Contact** | The Contact page (www.strideaide.com/contact.html), opened by the header's "Get In Touch" button: headline, the WhatsApp button and its enquiry form. The company name, address, phone and email shown on it are in **Contact & footer** |
| **Careers** | The Careers page (www.strideaide.com/careers.html), linked from the footer of every page: headline, intro, buttons and optional sections (e.g. one per open role), edited like the Impact page |
| **About Us** | Headline and the text under it, Mission and vision, Funding & Support, Our journey (the timeline), Research, **Team** (founders and advisors), Supported by (badges at the end) |
| **Contact & footer (all pages)** | Contact email, phone and LinkedIn page (shown in the footer of every page), company name and address (shown on the Contact page), the header button text, the footer, and the Privacy Policy PDF |
| **Images** / **Documents** / **Leaflets** | Upload or replace pictures, PDFs, and the patient leaflets used by Resources |

The **Homepage** form has these sections, top to bottom:

| Section | What it is |
|---|---|
| **Top banner** | Background, logo, headline, sub-headline and buttons |
| **The problem** | Heading and a short paragraph |
| **Impact in numbers** | The heading, how many figures to show and a button to the Impact page. The figures themselves are edited on the **Impact** page; the homepage shows the first few |
| **How it works** | The numbered steps (Screen, Stratify, Share, Follow up) |
| **Intro section (the human foot)** | "26 bones. 33 joints…" and a paragraph over the foot image. An optional quote can go on the left |
| **Products** | The "One system to protect the diabetic foot" heading and the cards' button text. The cards themselves come from **Product pages** |
| **Where we work** | PRAIAS and the clinics network as cards side by side, each with a small label, title, paragraph and an optional button |
| **Trust bar** | "Trusted and supported by" badges, each with an optional logo |
| **Testimonials** | Patient quotes (off until switched on) |
| **Partner paths** | "Work with us": the partner types and a button |
| **News** | The heading and button for the newest posts (the posts themselves are in **News posts**) |
| **Closing call to action** | The last section: heading, one line of text and buttons.  |

The **menu** at the top of every page fills itself in. **Products** lists the Product pages in their **Position** order, and **Programmes** lists the Programme pages, also in their **Position** order. Tapping "Products" or "Programmes" itself goes to that section of the homepage. **News** shows once there is a post. To change the menu's text, ask the site admin.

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
Product pages (or Programme pages) → click the page. The top of the page has the product name, tagline, headline, intro and image (a wide picture with one side left free for the text; **Text side** says which). It can also have a **Status** tag under the intro (e.g. "In development"; leave it empty once the product is available) and **Buttons at the top**. Under it, **Sections** are shown in order, each with a heading and any of:
- a **Paragraph**
- **Ticked points**: a ticked list, two columns on a desktop screen (**Mark before each point** can show a red warning sign instead, e.g. for symptoms)
- **Cards**: side by side, each with a title, an optional purple subtitle and an optional description
- **Buttons**

A section with only a heading stays hidden. Drag sections to reorder them.

To add a page for another product, click **Add an entry**. Its address comes from the product name (e.g. "StrideGPT" → /products/stridegpt.html). Give it a **Position** and a **Homepage card line**, and it gets a card on the homepage and an entry in the Products menu automatically. A new programme page works the same way, at /programmes/<name>.html: give it a **Position** for the Programmes menu, and add a card for it under Homepage → Where we work.

**Add a resource for patients**
Resources → **Add an entry** → fill in:
- **Title**. The page address comes from it, so give each language version its own title, e.g. "Daily foot check" and "Daily foot check (Kannada)".
- **Position**: where it comes on the Resources page. Keep the language versions of one resource next to each other.
- **Topic** (optional, e.g. Daily foot care) and **Language** (English, Kannada or Hindi). Both show small above the title.
- **Card line**: one or two sentences for its card on the Resources page.
- **Text**: the resource itself. Optional: a **Picture**, a **Leaflet** (PDF, adds a download button) and a **Video link** (adds a "Watch the video" button).

Then Save. The resource gets its own page with the note from **Resources page** under it, and a card on the Resources page, under the page's own sections. Have medical content checked by a clinician before publishing.

**Change a button's text or link**
Most sections with buttons have a **Button text** and a **Button link** field. A link can be:
- a page on this site, e.g. `aboutus.html`
- a full web address, e.g. `https://...`
- a PDF uploaded to **Documents** (e.g. a brochure), so the button downloads it
- the enquiry form on the Partner with us page, with "I'm interested in" already picked: `/partner-with-us.html?interest=footwear#enquiry`. Any word from the choice works (`d-poc`, `stridegpt`, `footwear`, `foot-2-0`, `praias`). Without `?interest=...`, the form opens with nothing picked.
- a WhatsApp chat with the contact phone: just type `whatsapp`
- **empty**: for the banner, Partner paths and closing buttons, an empty link opens an email to the contact address, with the button text as the subject. On the **Where we work** cards (and the Impact in numbers button), a button stays hidden until it has a link.

The phone number in **Contact & footer** is also used for every WhatsApp link (the footer's and any `whatsapp` button), so it only needs changing there. Keep the country code in it (e.g. +91).

**Hide a section**
For The problem, Impact in numbers, How it works, Where we work, Trust bar, Partner paths and News: empty the **heading** and Save. Fill it in again to bring the section back. The "Next" arrows skip hidden sections automatically.

**Change the figures, steps, badges or partner types**
Open the section → click an entry to edit it, **Add an entry** to add one, or drag to reorder.
- Five figures fit on one row on a desktop screen; four steps or partner types do.
- The figures are edited in one place: **Impact → Figures**. The homepage shows the first few of them (how many is set in Homepage → Impact in numbers), so keep the ones for the homepage at the top.
- In the **Trust bar**, an item without a logo shows as an outlined text badge. Add a **Logo** and it shows the logo with the text under it.

**Change a product's homepage card**
The homepage shows one card per product, with its name, tagline, **Homepage card line** and **Status** (e.g. "In development"), and a button to the product's page. All of these are edited on the product's own page (Product pages → click the product).
- To **reorder** the cards (and the Products menu), change each product's **Position**: 1 comes first.
- To **add** a product, add a product page (see above). To take one off the homepage, delete its product page.
- The heading above the cards and the button text are in Homepage → Products.

**Add or update a team member**
About Us → Team → Founders (or Advisors) → **Add an entry**, or click an existing person.
Photos should be square. They are shown as a small 90×90 circle.

**Replace an image**
Click the image field, then **Upload** a new picture (or pick one already uploaded) → Save.
Keep images under about 500 KB where possible, so the site stays fast. Photos from a phone are often several MB, so resize them first (about 1280 pixels wide is plenty).

**Turn on Testimonials**
Homepage → Testimonials → add at least one testimonial, with a name like "Patient, Bengaluru" → switch on **Show on the homepage** → Save. Only publish a quote with the person's consent.

**The enquiry form (Partner with us and Contact pages)**
Partner with us → Enquiry form, or Contact → Enquiry form: the heading, the "I'm interested in" choices, the Send button text and the message shown once it's sent. Each page has its own choices; emptying them hides the form. The fields themselves are fixed. Enquiries are emailed through Web3Forms to the address its key was created with; the key is in Contact & footer → Enquiry form key. Without a key, the form opens the visitor's own email app with their answers, addressed to the contact email.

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
