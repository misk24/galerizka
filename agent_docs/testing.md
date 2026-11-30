# Testing

## Required Before Completion

- [ ] `npm test` passes.
- [ ] `npm run lint` passes.
- [ ] `npm run build` passes for page, layout, sitemap or config changes.
- [ ] UI changes checked in a browser at 360px and 390px when available.
- [ ] No test skipped or weakened without the user's approval.
- [ ] Evidence reported in the final response.

## Commands

- All tests: `npm test`
- Single test file: `node --test app/api/order/schema.test.js`
- Lint: `npm run lint`
- Build: `npm run build`
- Typecheck: not applicable

Tests mock `globalThis.fetch` for Redis and Resend. Never call real services from tests. Copy the structure of `app/api/contact/route.test.js` and `security.test.js`.

## What To Test

| Change type | Minimum check |
|-------------|---------------|
| `lib/whatsapp.js` | Unit tests: number format, `encodeURIComponent` of line breaks, `&`, `#`, trimming |
| Order schema | Valid payload, phone normalization, bad dates, measurement range and comma decimals, `consent: false`, unknown keys rejected |
| Order email | `<script>` in name and notes comes out escaped, blank measurements print "-" |
| Order route | 415, 413 before rate limiter, 400, honeypot sends no email, success sends via Resend, 429 with `Retry-After`, 503 (Redis or env missing), 502 (Resend rejects) |
| Contact route after refactor | Existing tests still pass unchanged |
| UI | Browser check at 360px and 390px |
| Deploy | Real-phone flow below |

## User Flows To Verify

1. **Order, happy path (phone):** open `/pesan`, fill every field, tick consent, submit in under 3 minutes. Expect success state, the owner's email arrives, and "Kirim ringkasan lewat WhatsApp" opens WhatsApp with the text prefilled and unsent. Test on one Android phone and one iPhone.
2. **Consent:** submit stays disabled until the checkbox is ticked.
3. **Invalid input:** bad WhatsApp number, past date, measurement `500`. Friendly Indonesian field errors.
4. **Rate limit:** six submissions within 10 minutes from one IP. Sixth shows the 429 message.
5. **Service down:** unset a Resend or Redis variable on Preview. Expect the 503 message and the "Kirim lewat WhatsApp saja" fallback with the typed data kept.
6. **Resend fails:** force a failure. Fallback button still works.
7. **Navigation:** navbar links work from `/` and from `/pesan`.
8. **"Pesan Sekarang":** every instance goes to `/pesan`. No `wa.link` remains in code.
9. **SEO:** `/sitemap.xml` and `/robots.txt` render on Production. Rich Results Test passes for the homepage JSON-LD.
10. **Accessibility:** keyboard-only pass on `/pesan`, visible labels, focus ring, error messages announced.

## AI Checks

Not applicable.
