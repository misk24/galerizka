# Technical Design Document: Galerizka MVP

## How We'll Build It

### Recommended Approach: extend the existing site, one small feature at a time

Galerizka already runs on Next.js 16 (App Router), React 19, Tailwind CSS 4, Vercel Hobby, Resend and Upstash Redis. The MVP adds three things on top of that setup. Nothing is rebuilt and no new service is added.

- **Why this fits you:** an AI coding agent writes the code, you guide and test. Every feature is a small, self-contained task with its own tests, so a stuck or rate-limited AI session never leaves the site half broken.
- **What it costs:** Rp0 on current free tiers. Limits and cost triggers are in the Cost Breakdown. Verify current vendor pages before relying on any number.
- **Time to learn:** none new. You review, test on phones and set environment variables.
- **Limitations to know:** no database, so there is no order history. Orders exist only in the owner's email and WhatsApp. This is a deliberate privacy decision from the PRD.

### Alternatives Compared

**A. How the order reaches the owner**

| Option | Pros | Cons | Cost |
|--------|------|------|------|
| New `/api/order` route reusing the `/api/contact` pattern (Recommended) | Same security (validation, honeypot, Redis rate limit, Resend) already tested. No new account. Full control of Indonesian error messages. | A few new files to write and test. | Rp0 |
| Add an `orderType` field to the existing `/api/contact` route | Fewest files. | Mixes two forms in one route. Existing tests and the strict schema get messier. Order and contact messages share one rate-limit bucket. | Rp0 |
| Third-party form service (for example Formspree or Google Forms) | No server code. | New account and terms. Measurements go to a third party. Free-tier limits unknown. Looks off-brand. Not verified. | Verify at vendor |

**B. Where the form lives**

| Option | Pros | Cons |
|--------|------|------|
| Own page `/pesan` (Recommended, agreed) | Clean link for Instagram and TikTok bios. Own SEO title. Long form is easier to use on a phone. | One more page to test and add to the sitemap. Navbar anchor links need a small fix (see Feature 1). |
| Section on the homepage | One fewer page. | Long form crowds the homepage. No shareable link. |

**C. WhatsApp link format**

| Option | Pros | Cons |
|--------|------|------|
| Built `https://wa.me/<number>?text=<encoded>` (Recommended) | Official click-to-chat format. Works offline from any third party. Message is prefilled and unsent. | The `?text=` length limit is not verified. Keep the message short and test on real phones. |
| Keep `wa.link/4u5haz` | Already works. | Third-party short link. Cannot carry order details. |

## Project Setup Checklist

You already have most accounts. Check each before Week 1 ends.

- [ ] GitHub repo works and CI (`.github/workflows/ci.yml`) is green on the main branch.
- [ ] Resend account exists. The signup email equals `CONTACT_TO_EMAIL`. If they differ, the test sender fails with a 403 and no order arrives.
- [ ] Upstash Redis (via Vercel KV/Redis integration) is connected. `KV_REST_API_URL` and `KV_REST_API_TOKEN` exist in Preview and Production.
- [ ] `CONTACT_FROM_EMAIL` is `onboarding@resend.dev` (test sender, accepted risk), `CONTACT_TO_EMAIL` is your inbox.
- [ ] New variable `NEXT_PUBLIC_SITE_URL` set in Preview and Production to the real Vercel production address (needed for sitemap, canonical URL and JSON-LD).
- [ ] Google account ready for Google Business Profile. Start this in Week 1, because verification can take days.

### If an AI tool hits its usage limit mid-task

1. Do not paste half-finished code into another tool. Run `npm test` and `npm run lint` first.
2. Commit what passes to a branch, even if the feature is unfinished.
3. Open the next tool, point it at `docs/PRD-Galerizka-MVP.md`, this document and the Task Cards below. Say which task card you were on and what the last passing command was.
4. Part 4 prepares the agent files (`AGENTS.md` and similar) so any tool reads the same project rules.

## Building Your Features

Existing patterns to follow. Do not invent new ones:

- Client sections live in `components/sections/<name>/`, with a `useSubmit.js`-style hook for form logic (see `components/sections/contact/`).
- API routes live in `app/api/<name>/` with `route.js`, `schema.js`, `security.js` and tests beside them.
- Server files use relative imports (`./schema.js`), not the `@/` alias, because `node --test` does not resolve the alias. Client components may use `@/`.
- Tests run with `node --test`. No new test framework.
- Nothing reads environment variables at module load. The route reads them inside `POST`, so `npm run build` in CI works with only the placeholder key.

### Feature 1: Order form with measurements (P0)

**Complexity:** Medium. It is a copy-and-adapt of the contact form.

**Files to create or change**

| File | Purpose |
|------|---------|
| `app/pesan/page.js` | Server page. Metadata (title, description), skip link, Navbar, form section, Footer. |
| `components/sections/order/OrderForm.js` | Client form UI. |
| `components/sections/order/useOrderSubmit.js` | Submit logic, error mapping, success state. |
| `components/sections/order/constant.js` | Garment types, fabric options, measurement fields with Indonesian labels and helper text. |
| `app/api/order/route.js` | POST handler, same flow as `/api/contact`. |
| `app/api/order/schema.js` | Zod schema. |
| `app/api/order/email.js` | Builds the email HTML. Escapes every customer value. |
| `app/api/body-limit.js` | `readBodyWithinLimit` moved out of the contact route and shared by both routes. Existing `route.test.js` covers it. |
| `app/api/contact/security.js` | Change `checkRateLimit(req)` to `checkRateLimit(req, { prefix = "contact" } = {})`. The order route passes `"order"` so the two forms use separate buckets. Existing tests still pass because the default is unchanged. |
| `constants/constant.js` | Change menu hrefs from `#home` to `/#home` (and the other four). Without this, links in the navbar break on `/pesan`. |

**Fields (owner to confirm, see Open Questions)**

- `name` (required, 1-100)
- `whatsapp` (required). Accepts `0877...`, `62877...` or `+62877...`. Spaces, dots and dashes are removed. Stored as `62877...`.
- `garmentType`: `gamis`, `tunik`, `kemeja`, `batik-couple`, `permak`, `lainnya`
- `fabricSource`: `bahan-sendiri`, `bahan-galerizka`, `belum-tahu`
- `quantity`: whole number 1-50
- `neededDate`: `YYYY-MM-DD`, today or later in WITA (Asia/Makassar), at most 365 days ahead, and a real calendar date. The server computes "today" itself. It never trusts the browser.
- Measurements in cm, all optional strings: `lingkarDada`, `lingkarPinggang`, `lingkarPinggul`, `lebarBahu`, `panjangLengan`, `panjangBaju`, `lingkarLenganAtas`. Each is blank or a number 20-200. The comma or the dot works as decimal separator.
- `notes` (optional, max 2000). Group orders write each person's sizes here.
- `consent` (must be `true`)
- `website` (honeypot, same as the contact form)

The schema is `.strict()` like the contact schema. The client must send exactly these fields.

Schema sketch (the coding agent writes the final file):

```js
import { z } from "zod";

const measurement = z
  .string().trim().max(6)
  .refine((v) => {
    if (v === "") return true;
    if (!/^\d{1,3}([.,]\d)?$/.test(v)) return false;
    const n = Number(v.replace(",", "."));
    return n >= 20 && n <= 200;
  }, "Isi angka antara 20 dan 200 (cm)")
  .optional()
  .default("");

const whatsapp = z.string().trim()
  .transform((v) => v.replace(/[\s.\-()]/g, ""))
  .refine((v) => /^(\+62|62|0)8\d{8,11}$/.test(v), "Nomor WhatsApp tidak valid")
  .transform((v) => v.replace(/^(\+62|62|0)/, "62"));
```

**Server flow (same order as `/api/contact`)**

1. Read `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` inside `POST`. Missing or blank gives 503.
2. Content-Type must be `application/json`, otherwise 415.
3. A declared `content-length` over 16 KiB gives 413 before any Redis call.
4. Rate limit 5 per IP per 10 minutes through `checkRateLimit(req, { prefix: "order" })`. Redis failure gives 503. Over the limit gives 429 with `Retry-After`. Note: a school with shared wifi shares one IP, so five teachers ordering within ten minutes could be blocked. Accepted for the MVP. Raise the limit if you see this.
5. Read the body with the shared bounded reader. Too large gives 413. Bad JSON gives 400.
6. Zod validation. Invalid gives 400 with field errors.
7. Honeypot filled: return `{ ok: true }` without sending email.
8. Send the email with Resend. Failure gives 502. Success returns `{ ok: true }`.

**Email rules**

- Subject is fixed text plus the garment label from the allowed list, for example `Pesanan baru Galerizka: Gamis`. No free-text customer value goes into the subject.
- Every customer value in the HTML passes through `escapeHtml`. Line breaks in notes become `<br/>`.
- Blank measurements print as "-".
- The email has a "Balas lewat WhatsApp" button linking to `https://wa.me/<customer number>`. The customer gave a WhatsApp number, not an email, so there is no Reply-To.
- No customer data goes to `console.log`. Keep the existing pattern of logging only the error name.

**Form UX (simple, mobile-first)**

- One column. Large tap targets, same look as the existing contact form (dusty rose, blush, mulberry).
- Visible labels and short helper text on measurement fields. Do not rely on placeholders alone. Use `inputMode="decimal"` so phones show a number pad. Add a "cm" suffix.
- `type="date"` with `min` set to today.
- Consent checkbox text: "Saya setuju data saya dipakai untuk mengerjakan pesanan ini." Submit stays disabled until it is checked.
- Feedback area uses `role="alert"` for errors and `role="status"` for success, as in `Contact.js`.
- Error messages in Indonesian for 400, 429 and 503, as in `useSubmit.js`.
- Success: replace the form with a confirmation and the "Kirim ringkasan lewat WhatsApp" button (Feature 2).
- On any server error the form keeps what the customer typed and shows "Kirim lewat WhatsApp saja", built from the same values. The customer can still order if email fails.
- Nothing is saved in `localStorage` or cookies. Measurements stay in memory only.

**How to test**

- `app/api/order/schema.test.js`: valid payload, phone normalization, bad dates, measurement range and comma decimals, consent false, unknown keys rejected.
- `app/api/order/route.test.js`: copy the structure of `app/api/contact/route.test.js` (415, 413 before rate limiter, 400, honeypot sends no email, success sends through Resend, 429 with `Retry-After`, 503 when Redis or env missing, 502 when Resend rejects).
- `app/api/order/email.test.js`: a `<script>` in name and notes comes out escaped.
- Manual: submit one real order from your phone and check the email arrives.

### Feature 2: WhatsApp button with prefilled order details (P0)

**Complexity:** Easy.

**Files**

| File | Purpose |
|------|---------|
| `lib/whatsapp.js` | Plain JavaScript, no JSX, no alias imports, so `node --test` can load it. Holds the number and two functions. |
| `lib/whatsapp.test.js` | Tests for the helper. |
| `constants/constant.js` | `contacts` entry uses `buildWhatsAppUrl()`. |
| Hero, Navbar, MobileMenu, Cta | "Pesan Sekarang" now links to `/pesan`. |

```js
// lib/whatsapp.js
export const WHATSAPP_NUMBER = "6287763373270"; // owner to confirm it matches wa.link/4u5haz

export function buildWhatsAppUrl(message = "") {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
```

`buildOrderMessage(order)` in the same file returns a short Indonesian summary: name, garment, fabric, quantity, needed date, a one-line list of measurements that were filled, notes cut to 200 characters, and "Detail lengkap sudah saya kirim lewat form." Target under about 700 characters total. The real `?text=` limit is not verified. The message trims notes first if too long.

**Rules**

- Number in international format: no `+`, no leading zero, no spaces. `0877-6337-3270` becomes `6287763373270`.
- The text is URL-encoded with `encodeURIComponent`.
- WhatsApp links open in a new tab with `rel="noopener noreferrer"`.
- "Pesan Sekarang" goes to the form. The general chat link stays in the footer, the mobile menu contact list, and one secondary button "Tanya dulu lewat WhatsApp" on `/pesan`. This resolves the PRD wording (the PRD says both "open the order form" and "use the new link").

**How to test:** unit tests for number format, encoding of line breaks, `&`, `#` and emoji-free Indonesian text, and trimming. Then open the link on an Android phone and an iPhone. WhatsApp must open with the text prefilled and unsent.

### Feature 3: Local SEO and Google Business Profile (P0)

**Complexity:** Easy to medium. Half is manual, outside the code.

**A. Manual steps (you do these, not the AI)**

1. Create the Google Business Profile at business.google.com. Choose the business type. Decide with the owner whether to show the shop address (hybrid) or hide it (service-area). See Open Questions.
2. Use the exact business name `Galeriz.ka` and the same phone number as the website. Name, address style and phone must match the JSON-LD character for character.
3. Add category, service area (Selong, Lombok Timur), hours, photos and the website URL. Start verification. Methods vary, so follow what Google offers.
4. After approval, copy the review link from the profile (the "Ask for reviews" share option). Make a QR code later if you want. Do not offer discounts or gifts for reviews.
5. Verify current instructions on Google's help pages before you start. Not verified here.

**B. Code changes**

| Change | File |
|--------|------|
| Better title and description with service and place, for example `Jasa Jahit Baju dan Permak di Selong, Lombok Timur`. | `app/layout.js` (default metadata) |
| Page metadata for the form. | `app/pesan/page.js` |
| Sitemap listing `/` and `/pesan`. Returns an empty list if `NEXT_PUBLIC_SITE_URL` is missing, so the build never fails. | `app/sitemap.js` (new) |
| `robots.js` adds the sitemap line when the site URL exists. | `app/robots.js` |
| LocalBusiness JSON-LD on the homepage. | `app/page.js` |
| Descriptive Indonesian alt text on hero and portfolio images. | `Hero.js`, `Portfolio.js` |
| Open Graph image for sharing the link. Optional, only if time allows. | later |

**JSON-LD rules**

- Type `LocalBusiness`. Fields: `name`, `url`, `telephone` (`+6287763373270`, owner to confirm), `areaServed`, `address` with only `addressLocality: "Selong"`, `addressRegion: "Nusa Tenggara Barat"`, `addressCountry: "ID"` unless the owner chooses to publish a street address, and `sameAs` with the Instagram and TikTok links from `constants/constant.js`.
- Render with `<script type="application/ld+json">` and `JSON.stringify(data).replace(/</g, "\\u003c")` so no value can break out of the tag.
- Do not add review or rating markup. No real reviews exist yet, and invented ratings are not allowed.
- Check the result with Google's Rich Results Test after deploy.

**Alt text examples:** the hero shows tailored clothing, so something like "Busana jahitan Galeriz.ka, gamis dan batik buatan penjahit di Lombok Timur". Portfolio images use `${title}, ${categories}, jahitan Galeriz.ka`. Do not stuff keywords.

**Canonical URLs:** without a custom domain, the canonical address is the Vercel production address. Set it once in `NEXT_PUBLIC_SITE_URL`. If you move to a custom domain later, change that one value and re-verify the Google profile website.

## Design Implementation

### Matching the vibe: "Soft, feminine, elegant, trustworthy"

No new design system. Reuse what exists.

- **Colors** (already in `app/globals.css`): dusty rose `#c57c8a`, blush soft `#f7e8ec`, mulberry deep `#732c3f`, black cherry `#1a0b12`.
- **Fonts:** `app/layout.js` loads Cormorant Garamond for headings and Inter for body. `app/fonts.js` (Satoshi, Canela) is not imported anywhere found in the files shared. Decision for the coding agent: leave it alone in this MVP. Remove it later only after confirming nothing imports it. The Canela file is a "Trial" font, so check its license before using it in production.
- **Components:** reuse `Button`, `Animate`, `Badge`. Form inputs copy the classes from `Contact.js`, with visible labels added.
- **Mobile checks:** 360px and 390px width, thumb-reachable submit button, date and number inputs show the right phone keyboards.

## Database & Data Storage

None. This is a design rule, not a gap.

- No database, no file storage.
- Order data lives only in the owner's email inbox and in the customer's WhatsApp message.
- Redis stores only the rate-limit counter, keyed by a SHA-256 hash of the IP. It expires after 10 minutes.
- The portfolio stays in `components/sections/portfolio/constant.js`. A photo admin panel is out of scope.

## Product AI Features

None. AI is used only to help build. Non-AI automation in scope: email notification per order and the prefilled WhatsApp message.

## Builder Exit Review

Not applicable. The project is a normal GitHub repo that already builds locally and deploys on Vercel. No AI builder or no-code platform is used.

## Agent Orchestration Decision

One lead coding agent at a time, one task card at a time. No subagents and no workflow engine. If a tool hits its limit, hand the next card to another tool using the recovery steps in Project Setup.

### Task Cards (each is one AI session)

| # | Card | Done when |
|---|------|-----------|
| 1 | Add `lib/whatsapp.js` + tests | `npm test` passes |
| 2 | Extract `readBodyWithinLimit`, add `prefix` option to `checkRateLimit` | All existing tests still pass |
| 3 | `app/api/order/schema.js` + tests | Schema tests pass |
| 4 | `app/api/order/email.js` + `route.js` + tests | Route tests pass |
| 5 | Fix nav hrefs to `/#...` | Navbar links work from `/pesan` and from `/` |
| 6 | `/pesan` page and `OrderForm` | Form submits on desktop browser to a test inbox |
| 7 | Success state and WhatsApp fallback button | Works with Resend forced to fail |
| 8 | Point "Pesan Sekarang" to `/pesan`; contacts use `wa.me` | No `wa.link` left in code |
| 9 | Metadata, sitemap, robots, alt text | `/sitemap.xml` renders |
| 10 | JSON-LD | Rich Results Test passes |
| 11 | Real-phone test, preview deploy, production deploy | Definition of Done met |

## AI Assistance Strategy

| Task | Good tool pattern | Example prompt |
|------|------------------|----------------|
| Write a task card | Any coding agent with the repo open | "Do card 3 from docs/TechDesign-Galerizka-MVP.md. Follow the patterns in app/api/contact/. Run npm test and npm run lint and report the output." |
| Review before merge | A second tool, fresh session | "Review this diff for security: escaping, rate limit, secrets in logs. Do not edit." |
| Stuck on an error | Any tool | "Here is the exact error and the file. Explain in simple Indonesian, then fix it." |

Prompt template for a feature:

```
Project: Galerizka (Next.js 16 App Router, Tailwind 4, Resend, Upstash Redis).
Read docs/PRD-Galerizka-MVP.md and docs/TechDesign-Galerizka-MVP.md first.
Task: [card number and name].
Rules: extend, do not rebuild. Server files use relative imports. No database.
Do not log customer data. Run npm test, npm run lint, npm run build and show results.
```

## Deployment Plan

Platform stays Vercel Hobby (agreed). Git push to a branch creates a Preview deployment. Merge to main deploys to Production.

1. Work on a branch, for example `feature/order-form`. CI (`ci.yml`) runs `npm ci`, `npm audit` report, `npm test`, `npm run lint`, `npm run build`.
2. Environment variables in Vercel for both Preview and Production: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `NEXT_PUBLIC_SITE_URL`. Add `NEXT_PUBLIC_SITE_URL` to `.env.example` as a placeholder. Never commit real values.
3. Open the Preview link on an Android phone and an iPhone. Submit a full order. Confirm the email arrives and the WhatsApp message opens prefilled and unsent.
4. Merge, then repeat the same check on Production.

Backup options if Vercel Hobby terms become a problem: Vercel Pro, Netlify Free or Cloudflare Pages. Their terms and free limits are not verified. Moving would also need the Redis and Resend variables set again.

## Cost Breakdown

> Verify every figure on the vendor pages before relying on it. The numbers below come from the PRD's research note dated 2026-11-21 and were not re-checked in this step.

| Service | Free tier used | Limit to watch (verify current docs) | What happens if exceeded |
|---------|----------------|--------------------------------------|--------------------------|
| Vercel Hobby | Hosting, functions | Non-commercial-use terms (accepted risk). Function and bandwidth limits. | Account warning or upgrade prompt. |
| Resend | Email to owner | About 100 emails/day and 3,000/month per PRD. Test sender `onboarding@resend.dev` is for testing and sends only to the account owner's email. | Emails fail. Customers see an error and can use the WhatsApp fallback. |
| Upstash Redis | Rate limit counter | About 500K commands/month per PRD. Each submission uses a few. | Rate limiter fails closed, so the forms return 503. |
| Google Business Profile | Listing and reviews | Free. | None expected. |
| Custom domain | Not used | Not now (agreed). Revisit if email deliverability or search visibility suffers. | Check a registrar for the current price. Not estimated here. |

**Total now:** Rp0. At the expected low volume the free limits should not be reached. This is an estimate, not a measurement.

## Scaling Path

These are review points, not guarantees.

- **First 30 days:** count order emails and Google reviews. Note orders that still needed follow-up for missing measurements.
- **If emails arrive late or land in spam:** verify a sending domain in Resend (needs a custom domain) or send from a verified address.
- **If rate limit blocks real customers:** raise the limit or add a short allowance for shared IPs.
- **If orders exceed what inbox handling can manage:** add a database and an admin view as a separate Version 2 design.
- **If you outgrow Vercel Hobby:** move to a paid plan or another host.

## Important Limitations

1. **No order history.** If an email is deleted, the order is gone. *Workaround:* label or star order emails. Keep the WhatsApp chat.
2. **Test email sender.** `onboarding@resend.dev` is documented as for testing. *Workaround:* accepted for MVP. Watch spam folders and plan a verified domain if problems show up.
3. **No price on the form.** The owner quotes by WhatsApp. *Workaround:* "Mulai dari Rp" ranges are a nice-to-have after real prices are confirmed.
4. **Customers may type wrong measurements.** *Workaround:* helper text per field now. A self-measurement guide page is Version 2.
5. **Shared school IP can hit the rate limit.** See Feature 1.

## Risk Mitigation

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| AI tool hits usage limit mid-task | High | Medium | Small task cards, commit at each green test run, shared docs. |
| Email never arrives (403 from test sender) | Medium | High | Confirm `CONTACT_TO_EMAIL` equals Resend signup email. Test on Preview before launch. WhatsApp fallback exists. |
| Navbar anchors break on `/pesan` | High if skipped | Medium | Card 5 fixes the hrefs. Manual click test. |
| `node --test` cannot load a file that uses `@/` or JSX | Medium | Low | Keep tested server and lib files plain JS with relative imports. |
| Wrong WhatsApp number | Low | High | Owner confirms the number against `wa.link/4u5haz` before launch. Test with a second phone. |
| Personal data exposure | Low | High | No database, no data in logs, HTML escaping, consent checkbox, rate limit. Whether body measurements count as sensitive under UU PDP is unverified. This is not legal advice. |
| Vercel Hobby non-commercial terms | Medium | Medium | Accepted by owner. Backup hosts listed. |

## Success Checklist

### Before starting
- [ ] Resend signup email equals `CONTACT_TO_EMAIL`
- [ ] Redis variables present in Preview and Production
- [ ] Google Business Profile creation started
- [ ] Owner confirmed fields and WhatsApp number (see Open Questions)

### During development
- [ ] One task card at a time, tests green before moving on
- [ ] Commit after each green card
- [ ] No real secrets in Git

### Before launch
- [ ] All three P0 features work
- [ ] Android phone, iPhone and desktop browser tested
- [ ] Error cases checked: invalid input, 429, 503, Resend failure with WhatsApp fallback
- [ ] `/sitemap.xml`, `robots.txt` and JSON-LD checked on Production
- [ ] Friends and family test done

## Week-by-Week Plan

| Week | Work |
|------|------|
| 1 | Start Google Business Profile (manual, runs in parallel). Cards 1-5: WhatsApp helper, shared helpers refactor, order schema, email and route with tests, navbar fix. |
| 2 | Cards 6-8: `/pesan` page, success state, WhatsApp fallback, update "Pesan Sekarang" links. Preview deploy and first phone tests. |
| 3 | Cards 9-10: metadata, sitemap, robots, alt text, JSON-LD. Finish Google profile details. Set `NEXT_PUBLIC_SITE_URL`. |
| 4 | Card 11: real-phone testing, friends and family, production deploy, soft launch on Instagram, TikTok and WhatsApp. Share the review link with the first customers. Buffer for fixes. |

If a week runs long, the SEO cards (9-10) can ship after the form, since the form and WhatsApp button deliver the most value.

## Definition of Technical Success

- A customer submits a complete order from a phone in under 3 minutes.
- The owner receives the email, and the WhatsApp message opens prefilled and unsent on Android and iPhone.
- Invalid input, 429 and 503 show friendly Indonesian messages.
- No measurement is stored anywhere except the email.
- `npm test`, `npm run lint` and `npm run build` pass in CI.
- Monthly cost stays Rp0.
- You can read the task cards and run the checks yourself.

## Open Questions

1. Which measurement fields and garment types does the owner want? Are any measurements required for non-permak orders? The default in this design is that all are optional.
2. Is `0877-6337-3270` the number behind `wa.link/4u5haz`? It is used for the `wa.me` link and the JSON-LD phone.
3. What is the exact Vercel production URL for `NEXT_PUBLIC_SITE_URL`?
4. Should the Google profile be service-area or hybrid, and should a street address be shown on the website?
5. What is the real `?text=` length limit for `wa.me`? Unverified. Keep the message short and test on phones.
6. Do body measurements count as sensitive personal data under UU PDP (UU 27/2022)? Unverified.
7. Will `onboarding@resend.dev` stay reliable for real customer orders? Unverified. Revisit after the first 30 days.
8. Are Vercel Hobby non-commercial terms acceptable long term? Accepted for now.
9. Real price ranges per garment. None found for Lombok. Needed only for the nice-to-have.
10. Is `app/fonts.js` (Satoshi, Canela Trial) used anywhere? The files shared do not import it.

---
*Technical Design for: Galerizka MVP*
*Approach: extend the existing Next.js site with an AI coding agent, small task cards*
*Estimated time to MVP: 2-4 weeks (owner's agreed window; estimate, not a commitment)*
*Estimated cost: Rp0/month on current free tiers (verify vendor pages)*
*Document created: 2026-11-24*

## Handoff Context
<!-- Summary for the next workflow step. Keep this block with the saved document. -->
- Stage: techdesign
- App name: Galerizka
- User level: A  (A = vibe coder, B = developer, C = in-between)
- Target platform: web (mobile-first)
- Budget: free (Rp0, free tiers only; no custom domain)
- Timeline: 2-4 weeks
- AI in product scope: no
- Chosen stack: Next.js 16 App Router + React 19 + Tailwind CSS 4 (existing); Next.js route handlers on Node runtime; Zod validation; Resend email; Upstash Redis for rate limiting only; Vercel Hobby hosting; `node --test` and ESLint; GitHub Actions CI. No database, no auth, no analytics, no product AI.
- AI coding tool: mix of tools; user has used all major ones and is bothered by usage limits mid-task; primary tool undecided (Part 4 asks)
- Constraints: Extend the existing site, do not rebuild; Indonesian-language UI; free tiers only; mobile-first; no native app; stay on Vercel Hobby (non-commercial terms risk accepted); no custom domain; orders emailed to the Resend signup address using the `onboarding@resend.dev` test sender (risk accepted); measurements kept only in email, consent checkbox, no database; server files use relative imports and plain JS so `node --test` can load them; no env reads at module load
- Decisions: Agreed by user: order form lives at `/pesan` (own page); AI writes the code and the user guides and tests; simple form over fancy; biggest worry is getting stuck, so work is split into small task cards with tests; "Pesan Sekarang" buttons go to `/pesan`, general chat link uses `wa.me`; order route reuses the `/api/contact` pattern with a separate rate-limit prefix. Design recommendations pending owner confirmation: measurement fields all optional by default; `NEXT_PUBLIC_SITE_URL` for sitemap, canonical and JSON-LD; navbar hrefs changed to `/#...`; extract shared body-limit helper; leave `app/fonts.js` untouched.
- Open questions: measurement fields and requirements; confirm WhatsApp number; Vercel production URL; Google profile type and address display; `wa.me` text length limit; UU PDP status of body measurements; resend.dev deliverability; Vercel Hobby terms; real price ranges; whether `app/fonts.js` is used
- Research status: Partial research carried from the PRD (free-tier, WhatsApp, Google Business Profile and domain-price facts from 2026-11-21; competitor evidence bio-level only). No new research was done in this step. Pricing and limits were not re-verified; verify current vendor docs.
- Source files: PRD-Galerizka-MVP.md, research-request-Galerizka.md, and the site source files shared in this chat → docs/TechDesign-Galerizka-MVP.md

```json
{
  "schemaVersion": 1,
  "documentType": "techdesign",
  "appName": "Galerizka",
  "stack": {
    "frontend": "Next.js 16 App Router + React 19",
    "backend": "Next.js route handlers (Node runtime), Zod, Resend, Upstash Redis REST",
    "styling": "Tailwind CSS 4",
    "deployment": "Vercel Hobby"
  },
  "commands": {
    "setup": "npm install",
    "dev": "npm run dev",
    "test": "npm test",
    "typecheck": "",
    "lint": "npm run lint",
    "build": "npm run build"
  },
  "aiScope": "none"
}
```
