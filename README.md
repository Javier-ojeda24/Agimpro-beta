# AGINPRO web

Next.js (App Router, TypeScript) front for aginpro.org. WordPress + WooCommerce stays as CMS and checkout
(BAC Credomatic gateway). Design source: `Desktop/design/aginpro-home/01-vinilo.html`.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit tests (tariffs, payments, contact, redirects)
npm run typecheck && npm run lint
npm run build && npm start
```

> Tip: this folder lives inside OneDrive. `node_modules` and `.next` are large; pause OneDrive sync for this folder
> or move the project outside OneDrive if sync becomes slow.

## Environment variables (create `.env.local` with the ones you need)

| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public URL, used by sitemap, canonical URLs and share images. |
| `NEXT_PUBLIC_CHECKOUT_URL_TEMPLATE` | Checkout link template, e.g. `https://admin.aginpro.org/?add-to-cart={productId}&quantity={quantity}`. |
| `CF7_FEEDBACK_URL` | Contact Form 7 REST endpoint that sends the contact form e-mail. Without it the form shows a WhatsApp fallback. |
| `CF7_FIELD_NAMES` | Optional JSON that renames the form fields to match the WordPress form. |
| `LEGACY_ORIGIN` | Optional WordPress origin. Pages that do not exist in Next.js yet are served from it. |
| `NEXT_PUBLIC_SHOW_INTRO_REPLAY` | `1` shows the "Repetir intro" review button. Never set it in production. |

## Where things are

- `src/data/licenses.ts`: every license category and tariff (the only place with prices).
- `src/data/payments.ts`: which tariff can be paid online (WooCommerce product IDs).
- `src/data/redirects.ts`: old URL to new URL (permanent redirects).
- `src/data/site.ts`: address, links, navigation, sector list.
- `src/components/home/*`: the home sections. `HomeMotion.tsx` holds all the animation logic.
- `src/styles/*.css`: design tokens (palette) and styles. Only the AGINPRO palette is allowed.

## Update a price

Prices are never typed: each row stores the number of USMV and the price is `USMV x 124.64`
(value printed in the Tarifario). To change a tariff edit the `usmv` of the row in `licenses.ts`; if the USMV value
changes, edit `USMV_VALUE`. Run `npm test`: it checks known printed amounts. A row with a `review` note is quote-only
until someone confirms it against the PDF and removes the note.

## Enable online payment for a tariff

1. In WooCommerce create the product for that tariff and note its ID.
2. Add `"<tier id>": <product id>` to `WOO_PRODUCTS` in `src/data/payments.ts`.
3. Set `NEXT_PUBLIC_CHECKOUT_URL_TEMPLATE`.
4. The button changes from "Solicitar esta licencia" to "Pagar licencia" for that row only.

Open question for the business: most tariffs are monthly. Decide whether the product is a single payment, a
subscription or one month, and how it is renewed.

## Launch checklist (SEO)

1. Deploy (Vercel or any Node host) and point `aginpro.org` to it. Keep WordPress on a subdomain (`admin.aginpro.org`).
2. Set `LEGACY_ORIGIN` so pages not yet migrated keep working, then migrate them one by one and add redirects.
3. Verify `https://aginpro.org/sitemap.xml` and `/robots.txt`, then submit the sitemap in Google Search Console.
4. Check the redirects with the old URLs (`/licencias/adquiere-tu-licencia/`, `/isrc-agency-guatemala/`, ...).
5. Share a link on WhatsApp to confirm the preview image.

## Known gaps

- No Content-Security-Policy header yet (needs nonces for the inline `js` flag script).
- No rate limiting on `/api/contact`: it relies on the honeypot field and field limits.
- `Nosotros`, blog, convenios, Premios Estela and legal pages are still in WordPress.
