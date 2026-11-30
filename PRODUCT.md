# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Individuals in Lombok looking to order custom clothing or have garments altered.

## Product Purpose

Galeriz.ka provides custom tailoring and garment alteration services. Its website helps prospective customers understand the services, view examples of completed work, and contact the business to discuss a design, materials, measurements, or timing before agreeing to an order.

## Positioning

Meaningful differentiation from other tailors in Lombok is undecided.

## Operating Context

The website is written primarily in Indonesian. Customers can browse service information and portfolio examples, then send a message through the contact form. The site describes consultation before orders are agreed and says estimates are confirmed during that discussion.

## Capabilities and Constraints

- The site presents custom tailoring, alterations, design consultation, and requests tied to a customer-provided deadline.
- The contact form submits to `POST /api/contact`; it uses email delivery and Redis-backed rate limiting. Deployment requires the configured email and Redis environment variables described in `README.md`.
- The project is an existing Next.js App Router web application.
- The site includes a skip link to the main content.
- Specific service differentiators and other operating constraints are undecided.

## Brand Commitments

- The business name is Galeriz.ka.
- Existing customer-facing copy is primarily Indonesian. No additional voice or identity constraints have been confirmed.

## Evidence on Hand

- Portfolio photographs are included under `public/images/portfolio/`; the site presents them as examples of completed garments.
- The project includes Galeriz.ka logo assets under `public/images/logo/`.
- Portfolio descriptions and client references are present in the site content. Treat those as supplied content; do not invent additional customers, endorsements, or claims.
- No other proof or brand commitments have been confirmed.

## Product Principles

- Make the available tailoring services clear to prospective customers.
- Let customers assess the work through the supplied portfolio.
- Encourage discussion of design, materials, and timing before an order is agreed.
- Do not promise an estimate or delivery date before it is confirmed with the customer.
