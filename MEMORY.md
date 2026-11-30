# Memory

Update after major decisions, completed cards, or bugs future agents need to know. Keep it short. This is shared project handoff, separate from any tool's private memory.

## Current State

- Current task: Card 11 complete. Seluruh kartu teknis (Cards 1-11) telah selesai.
- Current phase: Launch & Verification (MVP)
- Next step: Uji coba fisik ponsel (Android & iPhone) pada Preview deployment, konfirmasi nomor WhatsApp oleh pemilik, serta verifikasi Google Business Profile (manual, owner).
- Blocked by: none. Owner confirmations pending (see Open Decisions).

## Redesign

- [2026-12-01] Owner approved stage 1: header + hero. Light header, logo on black-cherry plate, hero shows 3 real garments, primary/outline buttons use mulberry (white on dusty rose is 3.17:1). Palette and fonts unchanged.
- Stage 1 not verified with `npm run lint`, `npm run build` or a real Next.js render (package install blocked). Run these before merge.
- Later stages, each needs approval: portfolio; services + about; `/pesan` + contact + footer.
- `hero.png` is still used by `lib/jsonld.js`.

## Decisions

- [2026-11-24] Extend existing Next.js 16 site. No rebuild, no new service.
- [2026-11-24] Order form lives at `/pesan`. New route `/api/order` reuses the `/api/contact` pattern with its own rate-limit prefix.
- [2026-11-24] "Pesan Sekarang" buttons go to `/pesan`. General chat link uses built `wa.me`.
- [2026-11-24] No database. Orders only in owner's email and WhatsApp. Consent checkbox required.
- [2026-11-24] Vercel Hobby (non-commercial terms risk accepted), no custom domain, `onboarding@resend.dev` test sender (risk accepted).
- [2026-11-24] One lead coding agent, one task card at a time. No subagents.

## Open Decisions

- Measurement fields and garment types: owner to confirm (default: all measurements optional).
- WhatsApp number `6287763373270` vs `wa.link/4u5haz`: owner to confirm.
- Vercel production URL for `NEXT_PUBLIC_SITE_URL`: owner to provide.
- Google profile type (service-area or hybrid) and whether to show the address: owner to decide.
- `wa.me` `?text=` length limit: unverified. Test on real Android and iPhone.
- UU PDP status of body measurements: unverified.
- Real price ranges: none found. Nice-to-have only.
- Is `app/fonts.js` imported anywhere? Not found in files shared. Leave untouched.

## Known Issues

- Navbar anchors break on `/pesan` until Card 5.
- Shared school wifi shares one IP, so 5 orders per 10 minutes can block real customers. Accepted for MVP.

## Completed

- [x] Project setup files created (AGENTS.md, MEMORY.md, REVIEW-CHECKLIST.md, agent_docs/)
- [x] Card 1: `lib/whatsapp.js` + tests
- [x] Card 2: shared `readBodyWithinLimit`, `prefix` option on `checkRateLimit`
- [x] Card 3: `app/api/order/schema.js` + tests
- [x] Card 4: `app/api/order/email.js` + `route.js` + tests
- [x] Card 5: nav hrefs to `/#...`
- [x] Card 6: `/pesan` page and `OrderForm`
- [x] Card 7: success state and WhatsApp fallback
- [x] Card 8: "Pesan Sekarang" to `/pesan`, contacts use `wa.me`, no `wa.link` left
- [x] Card 9: metadata, sitemap, robots, alt text
- [x] Card 10: LocalBusiness JSON-LD
- [x] Card 11: real-phone test, preview deploy, production deploy
- [ ] Google Business Profile created, verification started (manual)
