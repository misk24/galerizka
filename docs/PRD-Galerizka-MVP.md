# Product Requirements Document: Galerizka MVP

## Product Overview

**App Name:** Galerizka (Galeriz.ka)
**Tagline:** Jahit sesuai ukuran Anda, pesan lewat satu form dan satu chat WhatsApp.
**Launch Goal:** Customers send complete orders (garment, fabric, measurements, needed date) without long back-and-forth chat, and the business becomes findable on Google in Selong and Lombok Timur.
**Target Launch:** TBD. The agreed build window is 2-4 weeks from the start of Part 3 work.

This MVP extends the existing Next.js website. It is not a rebuild.

## Who It's For

### Primary User: "Bu Rina" (example persona, not a real person)
A female teacher or office staff member in Lombok Timur who wears gamis, batik or tunik to work and wants clothes that fit her measurements. She orders mostly from her phone and already uses WhatsApp every day.

**Their Current Pain:**
- Ordering is a plain WhatsApp link: details (fabric, model, measurements, date) arrive piece by piece in chat.
- No public price information on the site, so she must ask for every price.
- She cannot easily find the business on Google, and sees no reviews.

**What They Need:**
- One place to send garment type, fabric, measurements and needed date.
- A clear idea of price before committing (price ranges are a later item, see Out of Scope).
- Trust: proof of other customers and a findable business listing.

### Secondary User: Group orderer
Someone ordering matching batik or couple outfits for several people. Needs the same form, with quantity and notes for sizes.

### Example User Story
"Meet Bu Rina, a teacher at a school in Lombok Timur who struggles to get fitted batik gamis. Every time she orders, she types her sizes into WhatsApp across many messages and still gets questions back. She needs one form that captures everything, then a ready-made WhatsApp message, so she can order in minutes and get a clear confirmation."

## The Problem We're Solving

Ordering today is a WhatsApp link only. The owner has no structure for incoming orders, customers must discover price and requirements by chatting, and the business has no Google Business Profile listing, no reviews and no local-search markup.

**Why Existing Solutions Fall Short (research findings, partly unverified):**
- Local tailors found (Instagram bios, e.g. Cahya House in Selong, Candra Tailor, Penjahit Mega Tailor): order by WhatsApp and Instagram, no public prices seen. *Source: research-Galerizka.md. Evidence is bio-level only; not verified beyond that.*
- Online ready-made gamis batik (Tokopedia, Lazada): cheap and quick, roughly Rp95.000-Rp750.000 per listing, but generic sizing. *Source: research-Galerizka.md, accessed 2026-11-21.*
- No Lombok tailor price list or customer-review evidence was found. Treat customer pain points beyond the owner's own experience as **assumptions**.

## User Journey

### Discovery → First Use → Success

1. **Discovery Phase**
   - How they find us: Instagram and TikTok (@galeriz.fashion), WhatsApp word of mouth, and (new) Google Search/Maps via a Business Profile.
   - What catches their attention: portfolio photos of gamis, batik and tunik; teacher customers already served (e.g. SMAN 1 Selong, SMAN 1 Keruak).
   - Decision trigger: made-to-measure sewing with design consultation.

2. **Onboarding (First 5 Minutes)**
   - Land on: the existing homepage (hero, services, portfolio).
   - First action: tap "Pesan Sekarang" and open the order form.
   - Quick win: submit one complete order and see a confirmation.

3. **Core Usage Loop**
   - Trigger: needs a new garment, a group order, or an alteration.
   - Action: fill the order form, then send the prefilled WhatsApp message.
   - Reward: owner replies with price and date confirmation on WhatsApp.
   - Investment: saved WhatsApp chat with the business.

4. **Success Moment**
   - "Aha!" moment: the owner confirms the order without asking for missing sizes.
   - Share trigger: finished garment pickup, when the owner shares the Google review link.

## MVP Features

### Must Have for Launch

#### 1. Order form with measurements
- **What:** A mobile-friendly form on the site that collects order details and emails them to the owner. It reuses the existing contact-form security pattern (validation, honeypot, Redis rate limit, Resend).
- **User Story:** As a customer, I want to send my garment type, fabric, measurements and needed date in one form so that the tailor has everything needed to quote and start.
- **Fields (proposed, owner to confirm):** name, WhatsApp number, garment type (gamis, tunik, kemeja, batik couple, permak), fabric (own fabric or from Galeriz.ka), quantity, needed date, measurements (lingkar dada, lingkar pinggang, lingkar pinggul, lebar bahu, panjang lengan, panjang baju, lingkar lengan atas), reference notes, consent checkbox.
- **Success Criteria:**
  - [ ] A customer can submit a complete order from a phone in under 3 minutes.
  - [ ] Submissions are validated, rate limited, and reach the owner's email.
  - [ ] Submit is blocked without the consent checkbox.
  - [ ] Friendly Indonesian error messages appear for invalid input, rate limit (429) and service down (503).
  - [ ] No measurements are stored in any database; they exist only in the email.
- **Priority:** P0 (Critical)

#### 2. WhatsApp button with prefilled order details
- **What:** Replace the third-party `wa.link/4u5haz` links with a built `wa.me` link carrying a short prefilled message. After the form is submitted, show a "Kirim ringkasan lewat WhatsApp" button with the order summary.
- **User Story:** As a customer, I want the WhatsApp chat to open with my order already typed so that I only press send.
- **Success Criteria:**
  - [ ] The link uses the number in international format without `+` or leading zero, and the text is URL-encoded.
  - [ ] The message opens prefilled and unsent on both an Android phone and an iPhone.
  - [ ] Existing "Pesan Sekarang" buttons use the new link.
  - [ ] If the form email fails, the customer can still send the order through WhatsApp.
- **Priority:** P0 (Critical)
- **Note:** The `?text=` length limit was not verified in research. Keep the message short and test on real phones.

#### 3. Local SEO and Google Business Profile
- **What:** Create and verify a Google Business Profile (service-area or hybrid, owner to choose), then add on-site markup so Google and customers can find and trust the business.
- **User Story:** As a customer searching "penjahit Selong", I want to find Galeriz.ka with its contact details and reviews so that I can trust it.
- **Success Criteria:**
  - [ ] Google Business Profile is created, verification started, and the website linked.
  - [ ] Homepage includes LocalBusiness JSON-LD with name, phone and area matching the Google profile exactly.
  - [ ] A sitemap is available and `robots.js` points to it.
  - [ ] Hero and portfolio images have descriptive Indonesian alt text.
  - [ ] Page title and description mention the service and Lombok Timur/Selong.
  - [ ] A Google review link or QR code is ready to share with customers, with no discounts offered for reviews.
- **Priority:** P0 (Critical)
- **Note:** Without a custom domain, the site stays on its Vercel address, so canonical URLs and the sitemap use that address.

### Nice to Have (If Time Allows)
- **"Mulai dari Rp" price ranges:** after the owner confirms real prices.
- **Self-measurement guide page:** how to measure with a tape (sources in research file).
- **Customer testimonials:** only with permission from real customers.

## Out of Scope (Not in MVP)
- **Online payment gateway**: Will add after orders flow reliably through the form.
- **Price calculator**: Will add after the owner has stable price ranges.
- **Photo admin panel / CMS for portfolio**: Will add after the MVP, once update frequency is known.
- **Self-measurement guide page**: Will add after seeing how often orders arrive with wrong measurements.
- **Analytics tool**: Will add after launch; the owner counts submissions from email and WhatsApp for now.
- **Custom domain**: Not now (agreed); revisit if email deliverability or SEO suffers.
- **Native app, paid ads, AI features**: Not planned.

*Why we're waiting: Keeps the MVP focused and launchable in 2-4 weeks.*

## How We'll Know It's Working

All targets below are **assumptions** set by the owner's defaults, not researched benchmarks.

### Launch Success Metrics (First 30 Days)
| Metric | Target | Measure |
|--------|--------|---------|
| Order-form submissions | 10 | Count emails received at the owner's inbox |
| Google reviews | 5 | Count on the Google Business Profile |
| WhatsApp orders that need no follow-up for missing measurements | TBD (owner to note) | Owner's manual tally in WhatsApp |

### Growth Metrics (Months 2-3)
| Metric | Target | Measure |
|--------|--------|---------|
| Order-form submissions per month | TBD after the first 30 days | Inbox count |

## Look & Feel

**Design Vibe:** Soft, feminine, elegant, trustworthy

**Visual Principles:**
1. Keep the current dusty rose, blush and mulberry palette and heading/body font pairing.
2. Large tap targets and short forms; every field must work with one thumb on a phone.
3. Clear Indonesian labels and helper text; no jargon.

**Key Screens/Pages:**
1. **Homepage (existing)**: Hero, About, Services, Portfolio, CTA, Contact, with updated "Pesan Sekarang" links.
2. **Order form (new)**: Section on the homepage or its own page; owner/AI assistant to decide in Part 3.
3. **Order confirmation (new)**: Success message plus the prefilled WhatsApp button.

### Simple Wireframe
```
[Order Form]
┌─────────────────────────┐
│  Pesan Jahitan Anda     │
├─────────────────────────┤
│ Nama / WhatsApp         │
│ Jenis pakaian / Bahan   │
│ Jumlah / Tanggal butuh  │
│ Ukuran (dada, pinggang, │
│ pinggul, bahu, lengan,  │
│ panjang baju)           │
│ Catatan model           │
│ [ ] Saya setuju data    │
│     dipakai untuk pesanan│
│ [   Kirim Pesanan   ]   │
├─────────────────────────┤
│ [Kirim lewat WhatsApp]  │
└─────────────────────────┘
```

## Technical Considerations

**Platform:** Web, extending the existing Next.js App Router site on Vercel
**Responsive:** Yes, mobile-first
**Performance:** Page load < 3 seconds
**Accessibility:** WCAG 2.1 AA minimum (existing skip link, labelled inputs and focus styles stay)
**Security/Privacy:** Form collects phone numbers and body measurements. Use a consent checkbox, keep data only in the owner's email (no database), and keep the existing honeypot, validation, 16 KiB body limit and Redis rate limit. Whether body measurements count as sensitive data under UU PDP (UU 27/2022) was not verified; this is not legal advice.
**Scalability:** Low volume expected. Free-tier limits: Resend 100 emails/day and 3,000/month; Upstash Redis 500K commands/month. Verify current docs.
**Hosting:** Vercel Hobby (free). Vercel's terms restrict Hobby to non-commercial use, and a business site may breach them. This is a recorded risk (see Open Questions).
**Email:** Resend with the `onboarding@resend.dev` test sender to the owner's own signup address. Resend documents this sender as testing-only, so deliverability risk is accepted for the MVP.

## AI / Automation Scope

**Product AI:** None. AI is used only to help build (coding assistants).
**User Outcome:** Not applicable.
**Data Access:** Not applicable.
**Provider / Retention:** Not applicable.
**Output Contract:** Not applicable.
**Human Confirmation:** Not applicable.
**Evaluation:** Not applicable.
**Telemetry / Cost:** Not applicable.
**Non-AI automation in scope:** order notification by email (Feature 1) and the prefilled WhatsApp message (Feature 2).

## Quality Standards

**What This App Will NOT Accept:**
- Placeholder content in production ("Lorem ipsum", sample images)
- Broken features: everything listed works or isn't included
- Skipping testing on real phones (Android and iPhone) before launch
- Ignoring accessibility basics

*These standards will be enforced by the AI coding assistant.*

## Budget & Constraints

**Development Budget:** Rp0 (free tiers only)
**Monthly Operating:** Rp0 on current free tiers; costs appear only if free limits are exceeded
**Timeline:** 2-4 weeks
**Team:** Solo founder using AI coding assistants

## Open Questions & Assumptions
- **Open:** Vercel Hobby is non-commercial only. Stay and accept risk (current decision), or move later to Pro, Netlify Free or Cloudflare Pages (terms not verified)?
- **Open:** Is the owner's `CONTACT_TO_EMAIL` the same address as the Resend signup email? (Owner said yes.) If not, orders will fail with a 403.
- **Open:** Final list of measurement fields and garment types (owner to confirm).
- **Open:** Service-area or hybrid Google profile, and whether to show the shop address.
- **Open:** Real price ranges per garment (none found for Lombok).
- **Open:** Whether the `wa.me` `?text=` form has a length limit.
- **Open:** Whether body measurements are sensitive data under UU PDP.
- **Assumption:** 10 submissions and 5 Google reviews in 30 days are reasonable targets.
- **Assumption:** Customers prefer one form plus WhatsApp over chat alone (not validated).
- **Unverified research:** competitor details are bio-level only; no customer review evidence was found.

## Launch Strategy (Brief)

**Soft Launch:** Announce the new order form on Instagram, TikTok and to existing teacher customers on WhatsApp.
**Target Users:** First 10 order-form users, starting with repeat customers.
**Feedback Plan:** Ask each customer what was confusing; note orders that still needed follow-up for missing details.
**Iteration Cycle:** Review after 30 days and adjust fields, then decide on Version 2 items.

## Definition of Done for MVP

The MVP is ready to launch when:
- [ ] All P0 features are functional
- [ ] Basic error handling works (invalid input, 429, 503)
- [ ] It works on an Android phone, an iPhone and a desktop browser
- [ ] One complete user journey works end-to-end: form, email received, WhatsApp message opens prefilled
- [ ] Analytics are not required (not in scope)
- [ ] AI checks are not applicable (no product AI)
- [ ] Friends/family test is complete
- [ ] Deployment on Vercel works with environment variables set in Preview and Production

## Next Steps

After this PRD is approved:
1. Create Technical Design Document (Part 3)
2. Set up development environment
3. Build MVP with AI assistance
4. Test with 5-10 beta users
5. Launch!

---
*Document created: 2026-11-24*
*Status: Draft — Ready for Technical Design*

---
## Handoff Context
<!-- Machine-readable summary for the next workflow step. Do not delete; the next prompt in the workflow reads this block. -->
- Stage: prd
- App name: Galerizka
- User level: A  (A = vibe coder, B = developer, C = in-between)
- Target platform: web (mobile-first)
- Budget: free (free tiers only; no custom domain)
- Timeline: 2-4 weeks
- AI in product scope: no
- Research status: Partial research (free-tier, WhatsApp, Google Business Profile and domain-price facts sourced, accessed 2026-11-21; competitor evidence is bio-level only; no verified Lombok prices or customer reviews; hypotheses remain labeled)
- Constraints: Extend the existing Next.js/Vercel/Resend/Redis site, do not rebuild; Indonesian-language; free tiers only; mobile-first; no native app; stay on Vercel Hobby (non-commercial terms risk accepted by owner); no custom domain; orders emailed to the owner's Resend signup address; measurements kept only in email with a consent checkbox and no database
- Decisions: Agreed by user: priority features are (1) order form with measurements, (2) WhatsApp button with prefilled order details, (3) local SEO and Google Business Profile; target customers are teachers, office staff, and groups ordering matching batik; no AI in product; stay on Vercel; no custom domain; CONTACT_TO_EMAIL equals the Resend signup email; 30-day goals of 10 order-form submissions and 5 Google reviews; version 2 holds payment, price calculator, photo admin panel and self-measurement guide; vibe is soft, feminine, elegant, trustworthy. Research recommendations (not agreed): reuse the /api/contact pattern for the order route; replace wa.link with built wa.me links; show the prefilled WhatsApp link after form submit.
- Open questions: Vercel Hobby non-commercial terms risk; confirmation of measurement fields and garment types; real price ranges; Google profile type (service-area or hybrid); wa.me ?text= length limit; UU PDP status of body measurements; resend.dev test-sender deliverability
- Source files: research-Galerizka.md → docs/PRD-Galerizka-MVP.md
---

```json
{
  "schemaVersion": 1,
  "documentType": "prd",
  "appName": "Galerizka",
  "oneLiner": "Mobile-first website extension that lets customers of a Lombok Timur tailoring business send complete made-to-measure orders through a form and a prefilled WhatsApp message.",
  "targetUsers": "Female teachers and office staff in Lombok Timur ordering gamis, batik and tunik, plus groups ordering matching batik.",
  "phase": "Foundation",
  "mustHave": [
    "Order form with measurements and consent, emailed to the owner",
    "WhatsApp button with prefilled order details",
    "Local SEO and Google Business Profile with LocalBusiness markup, sitemap, alt text and review link"
  ],
  "niceToHave": [
    "Mulai dari Rp price ranges",
    "Self-measurement guide page",
    "Customer testimonials with permission"
  ],
  "notInMvp": [
    "Online payment gateway",
    "Price calculator",
    "Photo admin panel or CMS",
    "Analytics tool",
    "Custom domain"
  ],
  "successMetrics": [
    "10 order-form submissions in the first 30 days (assumption)",
    "5 Google reviews in the first 30 days (assumption)"
  ]
}
```
