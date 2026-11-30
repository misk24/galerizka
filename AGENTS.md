# AGENTS.md — Galerizka

## Project

- **What this is:** Website jasa jahit busana custom Galeriz.ka (Lombok Timur). Next.js site being extended with an order form, prefilled WhatsApp message and local SEO. Not a rebuild.
- **Who it is for:** Female teachers and office staff in Lombok Timur ordering gamis, batik and tunik, plus groups ordering matching batik. Indonesian-language UI, mobile-first.

## Commands

Standard npm scripts apply (`npm run dev`, `npm run build`, `npm run lint`). Non-obvious:

- `npm test` runs `node --test` (Node built-in runner, no Jest/Vitest). It cannot resolve the `@/` alias or JSX.
- CI (`.github/workflows/ci.yml`) runs `npm ci`, audit report, `npm test`, `npm run lint`, `npm run build` with only `RESEND_API_KEY=re_test_ci_placeholder`. A change that needs other env vars at build time breaks CI.
- No typecheck: the project is plain JavaScript (`jsconfig.json`).

## Read first — when relevant

- Product scope or acceptance criteria: `docs/PRD-Galerizka-MVP.md`.
- Architecture, task cards, field rules, file list: `docs/TechDesign-Galerizka-MVP.md`.
- Product constraints: `agent_docs/project_brief.md`.
- Stack and commands: `agent_docs/tech_stack.md`.
- Checks and flows to verify: `agent_docs/testing.md`.
- Current progress and next card: `MEMORY.md`.

Work one Task Card at a time (TechDesign "Task Cards", 1-11). Run `npm test` and `npm run lint` before moving on. Commit when green.

## Gotchas

- Server and `lib/` files that tests load must be plain JS with **relative imports** (`./schema.js`), no `@/` alias, no JSX. Client components may use `@/`.
- Never read `process.env` at module load. Read inside `POST` (see `app/api/contact/route.js`). Otherwise `npm run build` fails in CI.
- `app/api/contact/security.js` trusts only `x-real-ip` (Vercel-provided), never `x-forwarded-for`. Rate limit fails closed (503) when Redis is missing or down. Do not weaken this.
- Zod schemas use `.strict()`. The client must send exactly the schema's fields, and the honeypot field is `website`.
- Escape every customer value with `escapeHtml` in email HTML. No free-text customer value in the email subject.
- Never `console.log` customer data. Log only the error name, as the contact route does.
- Never store measurements or orders anywhere (no DB, `localStorage`, cookies). They live only in the owner's email and the customer's WhatsApp message.
- The order route must use a separate rate-limit bucket: `checkRateLimit(req, { prefix: "order" })`.
- Navbar menu hrefs are `#home` style. Card 5 changes them to `/#home` so links work from `/pesan`.
- `Animate` builds class names as `animate-${animation}`. The keyframes live in `app/globals.css`. Do not rename them.
- Modal sets `aria-labelledby="modal-title"`, so the content heading needs `id="modal-title"`.
- Fonts: `app/layout.js` uses Cormorant Garamond and Inter. `app/fonts.js` (Satoshi, Canela Trial) looks unused. Leave it alone in this MVP.
- Do not invent review or rating markup in JSON-LD. No real reviews exist.
- WhatsApp number `6287763373270` (from `0877-6337-3270`) is **unconfirmed** against `wa.link/4u5haz`. Keep it in one place, `lib/whatsapp.js`.
- `wa.me` `?text=` length limit is unverified. Keep prefilled messages under about 700 characters and trim notes first.

## Protected areas

Keep secrets, credentials, private logs and customer data out of commits and unapproved transmissions. `.env*` is ignored by Git except `.env.example`. Preserve unrelated working-tree changes.

Within the requested card, continue through local implementation, checks and fixes without asking at every edit. Ask first before: deploying, changing Vercel environment variables, sending a real email through Resend, changing DNS or domains, adding a paid service, or adding a dependency. Tests must mock `fetch` and must never hit real Resend or Redis.

## Done means

Complete the requested behavior, run `npm test` and `npm run lint` (and `npm run build` for page or config changes), and fix failures caused by the change. For UI work, check 360px and 390px widths in a browser when available. Report **Changed**, **Checked** (actual output), **Not checked**, **Next decision**, **Recovery**. Update `MEMORY.md` after each card. If blocked, name the blocker and the remaining work. Do not weaken or skip a test to get green.
