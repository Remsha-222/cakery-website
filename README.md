# Cakery website (front-end build)

Open `index.html` through any static server (for example `npx http-server`).

## What is here
- `index.html`: shell, header, footer, loader
- `css/style.css`: design tokens (colours, fonts) at the top, then all styles
- `js/data.js`: business config (WhatsApp, delivery zones and fees, payment methods), categories, products, FAQ, journal. All demo content.
- `js/store.js`: storage layer (localStorage today). Replace with API calls when the backend exists.
- photos in `img/` are Unsplash stock (Unsplash licence) as placeholders until real product photos exist
- `js/views.js`: page templates
- `js/app.js`: router, page transitions, GSAP ScrollTrigger + Lenis motion, cart, checkout, designer, admin
- `js/lib/`: three r128, GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13 (bundled, no CDN needed)
- `img/`: put real photos here and list their file names in `CK.photos` in `js/data.js`

## Before a real launch
1. Real photos of real products, real prices, real contact details, real reviews.
2. Backend: Next.js + database (e.g. Postgres via Supabase or Prisma) for products, orders, custom requests and enquiries; image storage for uploads.
3. Secure staff login for the admin (the `#admin` page here is a browser-only demo with no login and must not ship publicly).
4. Payment gateway if online payment is wanted; until then orders are requests confirmed by phone or WhatsApp.
5. Domain, hosting, analytics, and legal review of the policy pages.
live link: https://remsha-222.github.io/cakery-website/
