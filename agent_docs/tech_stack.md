# Tech Stack

Last verified: not run. Stack taken from the Tech Design (2026-11-24) and the shared `package.json`/`package-lock.json`. Vendor limits are unverified.

## Stack

| Area | Choice | Notes |
|------|--------|-------|
| Frontend | Next.js 16 App Router, React 19 | Plain JavaScript, `@/*` alias via `jsconfig.json` |
| Backend | Next.js route handlers, Node runtime | `export const runtime = "nodejs"` |
| Validation | Zod 4 | `.strict()` schemas |
| Email | Resend (`onboarding@resend.dev` test sender) | Owner's own signup address only. Testing-only sender, risk accepted |
| Rate limit | Upstash Redis REST via Vercel KV vars | 5 requests per IP per 10 min, key is SHA-256 of `x-real-ip` |
| Database | None | By design |
| Auth | None | |
| Styling | Tailwind CSS 4 (`@tailwindcss/postcss`) | Theme tokens in `app/globals.css` |
| Icons | lucide-react, react-icons | |
| Deployment | Vercel Hobby | Non-commercial terms risk accepted. Push to branch = Preview, merge to main = Production |

## Commands

- Setup: `npm install`
- Dev: `npm run dev` (http://localhost:3000)
- Test: `npm test` (`node --test`)
- Typecheck: not applicable (plain JavaScript)
- Lint: `npm run lint`
- Build: `npm run build`
- Browser/device check: manual, see `agent_docs/testing.md`

## Environment variables (Preview and Production)

`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `NEXT_PUBLIC_SITE_URL` (new; add placeholder to `.env.example`). Never commit real values. `CONTACT_TO_EMAIL` must equal the Resend signup email, or sends fail with 403.

## AI Runtime

Not applicable.

## Important Patterns

- Layout of a feature: client section in `components/sections/<name>/` with a `useSubmit.js`-style hook. API route in `app/api/<name>/` with `route.js`, `schema.js`, `security.js`, tests beside them.
- Imports: server and `lib/` files use relative imports. Client components may use `@/`.
- Route flow (copy from `/api/contact`): env check 503, content-type 415, declared length 413, rate limit 503/429, bounded body 413, JSON 400, Zod 400, honeypot returns ok, Resend 502, success `{ ok: true }`.
- Shared helper `app/api/body-limit.js` (Card 2) holds `readBodyWithinLimit`.
- Env vars are read inside `POST`, never at module load.
- Errors: log only `error.name`. User-facing messages in Indonesian.
- WhatsApp helper `lib/whatsapp.js`: `WHATSAPP_NUMBER`, `buildWhatsAppUrl(message)`, `buildOrderMessage(order)`.
- Order field rules: `whatsapp` normalizes to `62...`; `neededDate` validated server-side in WITA, max 365 days ahead; measurements blank or 20-200 with `,` or `.` decimal; `quantity` 1-50; `notes` max 2000; `consent` must be `true`.
- JSON-LD rendered with `JSON.stringify(data).replace(/</g, "\\u003c")`. No review or rating fields.
