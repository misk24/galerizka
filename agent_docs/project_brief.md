# Project Brief

## Product

- One-line vision: Customers of a Lombok Timur tailoring business send a complete made-to-measure order through one form and one prefilled WhatsApp message, and the business becomes findable on Google.
- Target users: Female teachers and office staff in Lombok Timur (gamis, batik, tunik). Secondary: groups ordering matching batik or couple outfits.
- Primary user outcome: Order in under 3 minutes from a phone, and have the owner confirm without asking for missing sizes.

## Scope

- Must ship (P0):
  - Order form at `/pesan` with measurements and consent, emailed to the owner.
  - WhatsApp button with prefilled order details (`wa.me`), plus fallback when email fails.
  - Local SEO: Google Business Profile (manual), LocalBusiness JSON-LD, sitemap, robots, alt text, review link.
- Nice to have: "Mulai dari Rp" price ranges, self-measurement guide, testimonials with permission.
- Not in v1: payment gateway, price calculator, photo admin panel or CMS, analytics, custom domain, native app, paid ads, AI features.

## Principles

- Extend the existing site. Do not rebuild.
- Rp0: free tiers only (Vercel Hobby, Resend, Upstash Redis).
- No database. Measurements exist only in the owner's email and WhatsApp.
- Keep the palette: dusty rose `#c57c8a`, blush `#f7e8ec`, mulberry `#732c3f`, black cherry `#1a0b12`. Cormorant Garamond headings, Inter body.
- Soft, feminine, elegant, trustworthy. Large tap targets. Clear Indonesian labels, no jargon.
- No placeholder content, no broken features, no launch without Android and iPhone tests.

## Success Signals (assumptions, not benchmarks)

- 10 order-form submissions in the first 30 days.
- 5 Google reviews in the first 30 days.
- Owner notes orders that still needed follow-up for missing measurements.

## AI Position

No AI in the product. AI is used only to help build.
