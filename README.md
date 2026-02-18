
# TSF — Sattvic Catering (Next.js)

A Next.js 14 (App Router) website for **TSF** — pure sattvic catering (no onion & no garlic), aligned with the Hare Krishna Movement Visakhapatnam.

## Quick start
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Pages
- `/` Home
- `/about`
- `/catering`
- `/menus`
- `/gallery`
- `/faq`
- `/contact`
- `/quote` (Get a Quote form)
- `/thank-you` (shown after successful submission)

## Lead form
- The forms (`/quote` and `/contact`) POST to `/api/quote` and then **redirect to /thank-you**.
- To integrate email/CRM, update `app/api/quote/route.js` (e.g., Nodemailer/SendGrid) and add your secrets via `.env.local`.

## SEO
- Uses Next.js Metadata API: `app/layout.jsx` exports `metadata`.
- Open Graph image in `/public/images/og-banner.png`.
- JSON‑LD (FoodEstablishment → Caterer) injected via `<Script>`.
- `app/sitemap.js` and `app/robots.js` auto-generate sitemap/robots.

## Customize
- Replace contact details in footer and Contact/Quote pages.
- Put event photos in `/public/images/` and update gallery if needed.
- Set your live domain in `lib/seo.js` → `site.url` for correct canonical URLs and sitemap.

## Design
- Minimal, fast CSS (no external UI libs). Palette: saffron, maroon, cream, green.

---

**Note:** Design references include ISKCON-aligned sattvic restaurants such as The Higher Taste and Govinda’s; TSF is catering-only.
