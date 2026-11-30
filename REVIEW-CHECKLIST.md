# Review Checklist

Do not mark a card complete until the relevant checks pass. Report evidence.

## Basic Checks

- [ ] Diff is focused on the requested card.
- [ ] No unrelated files rewritten. `app/fonts.js` untouched.
- [ ] No secrets, tokens, customer data or private logs exposed. `.env*` not committed (except `.env.example`).
- [ ] No deploy, env var change or real email send happened without the user's authorization.
- [ ] `npm test`, `npm run lint` pass. `npm run build` passes for page or config changes. Failures explained.
- [ ] UI changes checked in a browser at 360px and 390px when available.

## Project-Specific

- [ ] Server and `lib/` files use relative imports and plain JS.
- [ ] No `process.env` read at module load.
- [ ] Order route uses `checkRateLimit(req, { prefix: "order" })`. Contact tests still pass.
- [ ] Zod schema is `.strict()`. Client sends exactly the schema's fields.
- [ ] Every customer value in email HTML passes through `escapeHtml`. No customer text in the subject.
- [ ] No customer data in `console.*`. No measurements in storage, cookies or `localStorage`.
- [ ] Consent checkbox blocks submit.
- [ ] Indonesian error messages for 400, 429, 503.
- [ ] WhatsApp link: number without `+` or leading zero, text via `encodeURIComponent`, `rel="noopener noreferrer"` on new-tab links.
- [ ] No `wa.link` left after Card 8.
- [ ] JSON-LD has no review or rating markup. Every `<` in the JSON is replaced with the six characters backslash, u, 0, 0, 3, c.
- [ ] Sitemap and robots do not fail the build when `NEXT_PUBLIC_SITE_URL` is missing.
- [ ] Accessibility kept: visible labels, focus styles, skip link, `role="alert"` and `role="status"` feedback.

## Security

- [ ] `npm audit` has no unaddressed high-severity finding.
- [ ] All user input validated at the API boundary.
- [ ] Rate limit still fails closed (503) when Redis is down.
- [ ] Honeypot still returns `{ ok: true }` without sending email.

## AI Checks

Not applicable. The product has no AI features.

## Final Evidence

The final response includes: files changed, commands run with results, browser or phone checks done, remaining risks, and the next card.
