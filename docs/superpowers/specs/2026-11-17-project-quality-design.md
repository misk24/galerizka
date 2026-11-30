# Galeriz.ka Project Quality Design

## Intent

Improve the maintainability, accessibility, responsiveness, and runtime efficiency of the existing Galeriz.ka site while preserving its customer-facing purpose and behavior. The site should remain a warm, rose-toned tailoring studio website for customers in Lombok.

## Goals

- Keep the current landing page section order and the rose palette, Cormorant Garamond headings, and Inter body text.
- Preserve all working customer journeys: section navigation, WhatsApp order links, portfolio filters and detail modal, and contact form submission with its loading, success, validation, rate-limit, and service-unavailable feedback.
- Improve component boundaries, shared UI behavior, responsive layout, accessible names and focus behavior, and image/animation loading where the current implementation supports it.
- Keep supplied portfolio content and business claims unchanged unless correcting a demonstrable code defect.
- Build on the current branch's local edits without discarding or broadly rewriting them.

## Non-goals

- No new customer-facing capabilities, service claims, testimonials, or portfolio content.
- No change to contact API, email delivery, Redis rate limiting, or deployment configuration.
- No new dependencies unless an existing dependency cannot reasonably support a necessary improvement.
- No replacement visual identity or section reordering.

## Anti-goals

- Avoid a broad file migration that makes a small site harder to navigate.
- Avoid adding abstraction without a repeated behavior or clear ownership boundary.
- Avoid adding animation, decorative effects, or generic card patterns to make the page appear more elaborate.
- Avoid removing existing local tests or changing user-owned working tree changes as incidental cleanup.

## Constraints and current context

- The project is a Next.js App Router application with section components under `components/sections`, reusable UI under `components/ui`, shared hooks under `hooks`, and contact API code under `app/api/contact`.
- The home page currently renders Navbar, Hero, About, Services, Portfolio, CTA, Contact, and Footer in that order.
- The product brief says prices and delivery estimates are discussed and confirmed with each customer; do not introduce promises.
- The contact endpoint depends on configured Resend and Redis credentials. Keep its request shape and failure behavior intact.
- The branch is `redesign/landing-copy` and has existing modified and untracked files, including current font, copy, error-message, order-link, documentation, and test changes. Treat these as user work and inspect before editing.
- UI direction: Design Read is the established Galeriz.ka rose-toned fitting-room system in `DESIGN.md`. ENERGY 2, RHYTHM 2, MOTION 2: quiet editorial styling, varied but restrained section pacing, and limited purposeful motion.

## Approaches considered

1. **Incremental cleanup in the current structure (chosen).** Preserve the page composition and file layout, then improve the concrete component and rendering issues found in review. Split or consolidate modules only where responsibilities are demonstrably mixed. This best protects the current in-progress work and minimizes regression risk.
2. **Broad project reorganization.** Move sections, content, and state into a new feature-oriented architecture and standardize every component at once. This could make boundaries more uniform but would create substantial churn without evidence that the existing section structure is blocking future work.

## Implementation direction

- Inspect every changed or untracked file before editing it; do not reset, delete, or overwrite existing work.
- Keep route content and section order stable while reviewing client/server boundaries, repeated UI logic, event and focus behavior, semantics, responsive states, and unnecessary client-side work.
- Prefer existing libraries and design tokens. Replace decorative emoji used as service icons with relevant vector icons from the existing icon dependencies if the current content and interface remain clear.
- Keep form and modal feedback accessible, preserve focus and keyboard behavior, and ensure no navigation target becomes invalid.
- Use the current design system and real supplied imagery; do not add fabricated proof or performance claims.
- Report only measured performance outcomes. Use lint/build and browser inspection where available; do not add or run tests unless requested.

## Left to the implementer

The exact files and smallest useful edits will be selected after completing a source review. The implementer may make local code organization decisions that preserve the constraints above. Any change that would alter a customer-visible flow, page order, or confirmed visual identity requires returning to the owner first.
