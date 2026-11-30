# Galeriz.ka Project Quality Implementation Plan

> **For agentic workers:** Use `superpowers:executing-plans` to implement this plan task by task. Steps use checkbox syntax for tracking.

**Goal:** Improve code quality, accessibility, responsive behavior, and runtime efficiency while preserving Galeriz.ka's current content, visual identity, page order, and customer journeys.

**Architecture:** Keep the current App Router and section-based organization. Refine existing reusable UI and client/server boundaries in place; add no new abstraction unless a repeated behavior warrants it. Keep the contact endpoint and its request contract unchanged.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind CSS 4, existing Lucide/React Icons, existing Playwright-capable browser tooling if available.

**Spec:** `docs/superpowers/specs/2026-11-17-project-quality-design.md`

## Global Constraints

- Preserve section order, visual identity, portfolio content, and all existing customer journeys.
- Preserve the contact API request shape, email delivery, Redis rate limits, and feedback states.
- Inspect current local changes before touching a file; do not reset or delete user work.
- Preserve the current deletion of `.github/dependabot.yml` and `.github/workflows/dependency-update-proposal.yml`; do not restore them as incidental cleanup.
- Keep prices, lead times, and business claims grounded in supplied content.
- Do not add dependencies or report unmeasured performance gains.

## Review Focus

- Mobile navigation opens, closes on Escape and navigation, exposes its expanded state, and returns focus to its trigger.
- The portfolio dialog has a valid accessible name, keyboard containment, Escape/backdrop close behavior, and focus restoration.
- Contact success, validation, rate-limit, and unavailable-service states remain understandable and do not lose user input unexpectedly.
- Small viewport widths do not create horizontal overflow; sticky navigation does not hide anchor targets or keyboard focus.
- Images reserve layout space and prioritize only the actual hero asset; animation remains usable with reduced motion.

## Files and boundaries

- Reusable interaction: `components/ui/Button.js`, `components/ui/Modal.js`, `components/layout/header/Navbar.js`, `components/layout/header/MobileMenu.js`, and the existing hooks in `hooks/`.
- Page rendering and visual assets: `components/sections/hero/Hero.js`, `about/About.js`, `services/Services.js`, `portfolio/Portfolio.js`, `cta/Cta.js`, `contact/Contact.js`, `layout/footer/Footer.js`, `components/sections/services/constant.js`, `components/sections/portfolio/constant.js`, `app/globals.css`, and `app/layout.js`.
- Existing contact behavior: `components/sections/contact/useSubmit.js` and `components/sections/contact/errors.js`; preserve their current local edits and API contract.
- Browser verification: use the requested webapp-testing workflow if its runtime is available. Keep any throwaway browser script outside tracked project files.

### Task 1: Navigation and reusable interaction quality

**Files:**
- Modify only as needed: `components/ui/Button.js`, `components/ui/Modal.js`, `components/layout/header/Navbar.js`, `components/layout/header/MobileMenu.js`, `hooks/useEscapeKey.js`, `hooks/useOnClickOutside.js`, `hooks/useScrollLock.js`, `hooks/useModal.js`.

- [ ] Inspect each current diff and preserve existing `orderUrl` wiring.
- [ ] Make the button API consistent for links and native buttons, including visible focus, disabled/loading behavior, and valid link semantics.
- [ ] Ensure mobile menu state, dismissal, touch/click-away behavior, keyboard focus, and `aria-expanded` remain synchronized.
- [ ] Ensure the portfolio modal's title association is real and its focus handling works when opened, closed, or unmounted.
- [ ] Use existing hook utilities where they already provide the needed behavior; remove duplication only when the resulting ownership is clearer.

### Task 2: Page rendering and media efficiency

**Files:**
- Review/modify as needed: the page and layout files listed under “Page rendering and visual assets,” plus `components/ui/Animate.js`.

- [ ] Identify components marked client-only that do not use client state, effects, or event handlers; move only safe cases back to Server Components.
- [ ] Replace service emoji glyphs with semantically appropriate existing vector icons while retaining service names and descriptions.
- [ ] Review image dimensions, `sizes`, priority, and loading so the hero image is prioritized and below-fold work stays lazy.
- [ ] Keep motion restrained and ensure the existing reduced-motion preference is respected; avoid adding entrance effects to every section.
- [ ] Consolidate repeated layout classes or data only where the source demonstrates a real repeated responsibility.

### Task 3: Contact and accessible feedback

**Files:**
- Review/modify as needed: `components/sections/contact/Contact.js`, `components/sections/contact/useSubmit.js`, `components/sections/contact/errors.js`.

- [ ] Preserve the current API payload, success reset behavior, and all existing error mappings.
- [ ] Improve visible/assistive field labels, field-level error association, and loading/status announcements without changing submission behavior.
- [ ] Confirm failed submissions retain the entered data and that the user can recover from network, validation, 429, and 503 responses.

### Task 4: Browser and build verification

**Files:**
- No tracked test file is required; keep any browser script temporary.

- [ ] Run `npm run lint` and `npm run build` after implementation.
- [ ] Follow the `webapp-testing` reconnaissance-then-action flow: inspect rendered DOM after `networkidle`, then exercise mobile navigation, portfolio dialog, form feedback, keyboard focus, and narrow viewport layout.
- [ ] Capture a screenshot or DOM evidence at desktop and mobile widths when the browser runtime works.
- [ ] If Playwright cannot run because Python is unavailable, do not install Python; use an available browser control or report the limitation and complete build/lint verification.
- [ ] Recheck `git diff --check` and `git status` to confirm no unrelated local files were changed or removed.
