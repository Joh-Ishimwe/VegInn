# Editing website content

Most content lives in small TypeScript files in `lib/`. Each file is the single
source of truth for its content: change it once and every page that uses it
updates. After editing, run `pnpm build` to check for typos, then push to a
branch to get a Vercel preview.

| What you want to change | File |
|---|---|
| Phone, email, WhatsApp number, social links, menu | `lib/site.ts` |
| Products: names, descriptions, sizes, ingredients, storage, **prices**, photos | `lib/products.ts` |
| Impact numbers and the farmer story | `lib/impact.ts` |
| Form fields and validation rules | `lib/form-schemas.ts` |
| Brand colours and fonts | `app/globals.css` (tokens at the top) |

## Products

Each product in `lib/products.ts` has these fields:

- `price`: leave as `null` to show "Price on request". To publish prices:
  `price: { '250 g': 2500, '500 g': 4500 }` (numbers in RWF).
- `confirmed`: set to `true` once the team has checked the ingredients and
  storage text. While `false`, the product page shows "Some details for this
  product are being finalised".
- `image`: a path under `public/`, for example `/products/soup-mix.jpg`, or
  `null` for a branded "Photo coming soon" panel. Use photos at least
  1200 px wide; Next.js resizes them for each screen automatically.
- `slug`: the web address (`/products/<slug>`). Avoid changing it once live,
  because links shared on WhatsApp will stop working.

Adding a product = adding one entry. Its page, its card, its WhatsApp order
message and its sitemap entry are created automatically.

## Rules from the brand brief

Do not publish prices, stock, delivery areas, shelf life, certifications,
organic status, food-safety claims or testimonials until they are confirmed by
the business.
