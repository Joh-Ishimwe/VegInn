# VegInn redesign: quality assurance report

**Date:** 7 December 2026
**Build tested:** local production build (`pnpm build && pnpm start`), Next.js 16.4.5
**Method:** automated browser tests (Playwright + Chromium) in `tests/qa/qa_suite.py`, plus a visual review of screenshots at phone, tablet and desktop widths.

**Result: 522 of 522 automated checks pass.** This report lists what was tested, what was found and fixed, and what could **not** be tested.

| Area | Checks passed |
|---|---|
| Pages (status, JavaScript errors, failed requests) | 65 / 65 |
| Navigation (desktop, mobile menu, Order Now) | 14 / 14 |
| Internal links and in-page anchors | 48 / 48 |
| Images (load, alt text) | 21 / 21 |
| Responsive (375 px, 768 px, 1440 px; no sideways scrolling; tap targets) | 48 / 48 |
| WhatsApp ordering | 72 / 72 |
| Forms (validation, errors, success, timeout, spam limit) | 16 / 16 |
| Accessibility (axe-core WCAG 2.1 AA + best practice, keyboard) | 70 / 70 |
| SEO (titles, descriptions, canonical, Open Graph, headings, structured data) | 150 / 150 |
| Branding (fonts, colours, logo on every page) | 9 / 9 |
| Performance (image optimisation, image weight, LCP) | 9 / 9 |

---

## Issues found and fixed

### On the live site before the redesign
| Issue | Fix |
|---|---|
| Partners page loaded `/distributor-2.jpg`, but the file is `.png` (broken image) | Page rebuilt; all images now verified to load |
| Footer social icons had no accessible name (screen readers read "link") | Each icon link now has a label, e.g. "VegInn on Instagram" |
| Form labels were not linked to their inputs | Every field has a `<label for>` and errors are linked with `aria-describedby` |
| Form API checked the email service **before** validating, so visitors never saw field errors when email was down | Validation now runs first; field errors appear next to each field |
| Mobile menu showed "Careers" but the desktop menu didn't | One shared navigation list (`lib/site.ts`) used everywhere |
| Old orange logo; no VegInn Fresh identity; Geist font instead of brand fonts | New logos, colours and fonts across all pages |
| Organisation structured data listed Twitter and a LinkedIn company page not used anywhere else | Now uses the real Instagram, LinkedIn and TikTok links |
| About page claimed "food safety" assurance | Removed: the brief says not to make food-safety claims |

### Found by QA during the redesign and fixed
| Issue | Fix |
|---|---|
| Google Fonts blocked the build when offline or behind a proxy | Poppins, Inter and Lora are now self-hosted in `app/fonts` |
| 8 meta descriptions too long for Google (over 170 characters) | Shortened to 135–160 characters |
| 3 Careers pages shared one title and had no share image | Each has its own title, description, canonical URL and image |
| Low colour contrast: step numbers (sage on white), small gold label on green, WhatsApp card subtitle | New accessible tokens `sage-dark` (5.5:1) and `gold-light` (5:1) |
| Floating WhatsApp button sat outside any page landmark | Wrapped in an `<aside aria-label="Quick contact">` |
| Map credit link not distinguishable from surrounding text | Underlined and recoloured |
| Careers "Subscribe" button 36 px tall (too small to tap reliably) | Default button height raised to 44 px site-wide |

---

## What each test does

- **Pages and links:** every page in `sitemap.xml` (25) is opened; it must return 200 with no JavaScript errors and no failed requests. Every internal link found on every page is followed, and every `#anchor` must exist on its target page. Unknown pages and unknown product URLs must return 404.
- **Mobile menu:** opens, lists all 7 pages + Order Now, closes after tapping a link, closes on Escape, reports `aria-expanded`.
- **WhatsApp:** every WhatsApp link on 8 pages must go to +250 786 866 111 and open in a new tab. Each product card's message must name the product. On a product page, changing pack size and quantity must update the message (tested 250 g ×1 → 500 g ×3 → ×2). Quantity is capped between 1 and 50. Clicking opens `wa.me` in a new tab (intercepted in the test, so no message was sent).
- **Forms:** empty and invalid submissions show the right error next to each field and an announced summary. Valid data passes validation. Success state verified with a mocked 200 response. A request that hangs is cut off after 15 s with a clear message. The button is disabled while sending (no double submissions). The 6th request in a minute from one visitor is refused (spam protection).
- **Accessibility:** axe-core on 12 key pages (no issues of any severity), skip link is the first Tab stop, headings never skip a level, every image has alt text.
- **Responsive:** 12 pages at 375, 768 and 1440 px: no horizontal scrolling; on phones every button and menu link is at least 40 px tall.

## Not tested, and why

| Item | Why | What to do |
|---|---|---|
| **Real email delivery from the forms** | No `RESEND_API_KEY` in the test environment, so the API correctly returns "temporarily unavailable" (503) with a WhatsApp/email fallback. | After deploying a preview with the key set in Vercel, send one test enquiry from each form (Business partnership, Farmer, Contact) and confirm it arrives at info@veginn.rw. |
| **WhatsApp conversation actually opening** | Tests check the link and message but do not send a WhatsApp message. | Confirm +250 786 866 111 is a WhatsApp (ideally WhatsApp Business) number, then tap "Order on WhatsApp" on a phone. |
| **Map tiles** | OpenStreetMap was blocked by the test environment's network. The map code is unchanged from the live site. | Check the map on the Farmers & Impact page in the preview. |
| **Vercel Analytics** | The analytics script only exists on Vercel (it returns 404 locally, which is expected). | Nothing; it works once deployed. |
| **Real-world speed** | LCP was measured on a local server (80–130 ms), not over mobile data. | Run PageSpeed Insights on the preview URL. |
| **Other browsers** | Tested in Chromium only. | Spot-check Safari on an iPhone and Chrome on Android. |

## Content to confirm before going live

- **Impact figures** (30+ farmers, 2 districts, 10+ buyers) are carried over from the live site. The brief asks for them to be re-confirmed. Edit `lib/impact.ts`.
- **WhatsApp number**: set in `lib/site.ts` (`whatsappNumber`).
- **Products**: no prices, stock or shelf life are shown ("Price on request"). Ingredients for Everyday Vegetable Mix and Soup Mix are blank ("Details being finalised"), and Carrot Cuts and Green Beans are marked unconfirmed. Edit `lib/products.ts`.
- **Product photos** are crops of the VegInn Fresh packaging mockups. The Stir-Fry Mix mockup says **400 g** while the range is sold in **250 g and 500 g**, and the Green Beans mockup shows what look like peas. Replace with real product photography when available (`public/products/`). Everyday Vegetable Mix and Soup Mix show a branded "Photo coming soon" panel.
- **Farmer story** (Uwintije Clemantine) is carried over unchanged from `lib/impact.ts`.

## How to rerun the tests

```bash
pnpm build && pnpm start -p 3100          # terminal 1
pip install playwright && playwright install chromium
# axe-core: npm pack axe-core && tar xzf axe-core-*.tgz  (then set AXE_PATH to package/axe.min.js)
AXE_PATH=path/to/axe.min.js python tests/qa/qa_suite.py   # terminal 2
```
