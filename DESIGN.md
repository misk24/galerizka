---
name: Galeriz.ka
description: "A warm, rose-toned visual system for a custom tailoring studio in Lombok."
colors:
  dusty-rose: "#c57c8a"
  deep-mulberry: "#732c3f"
  soft-blush: "#f7e8ec"
  black-cherry: "#1a0b12"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.2
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "clamp(1rem, 0.9rem + 0.3vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    letterSpacing: "0.05em"
rounded:
  pill: "9999px"
  card: "16px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "96px"
  section-wide: "128px"
components:
  button-primary:
    backgroundColor: "{colors.deep-mulberry}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.deep-mulberry}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "32px"
  input:
    backgroundColor: "{colors.white}"
    rounded: "0"
    padding: "12px 16px"
---

# Design System: Galeriz.ka

## Overview

**Creative North Star: "The Rose-Toned Fitting Room"**

Galeriz.ka’s interface pairs a warm rose palette with the clarity of a contemporary tailoring studio. Cormorant Garamond gives headings a soft, expressive contrast; Inter keeps service details, forms, and navigation easy to scan. The overall mood is personal and welcoming, with the supplied garment photography carrying the craft story.

The system uses generous section spacing, rounded cards, pill-shaped actions, and gentle shadows to make browsing and contacting the studio feel approachable. Deep mulberry and black cherry anchor the lighter rose tones in headings, navigation, and the footer. No visual anti-reference has been confirmed.

**Key Characteristics:**
- Warm rose and berry colors grounded by deep plum and white.
- Expressive serif headings paired with practical sans-serif text.
- Rounded, lightly elevated cards and clear pill-shaped actions.
- Garment photography is the main visual evidence.

## Colors

The palette moves from dusty rose and soft blush to deep mulberry and black cherry, with white providing a clean surface.

### Primary
- **Dusty Rose** (#c57c8a): Primary buttons, section labels, small accents, and hover details.
- **Deep Mulberry** (#732c3f): Headings, outline button hover states, modal controls, and dark image overlays.

### Neutral
- **Soft Blush** (#f7e8ec): Pale section backgrounds, card borders, and icon tiles.
- **Black Cherry** (#1a0b12): Header and footer surfaces, plus primary body copy.
- **White** (#ffffff): Card and form surfaces, and text on dark or accent backgrounds.

**The Rose Accent Rule.** Use dusty rose for clear actions and small emphasis; reserve deep tones for readable contrast and anchoring surfaces.

## Typography

**Display Font:** Cormorant Garamond (with Georgia, serif fallback)  
**Body Font:** Inter (with Arial, sans-serif fallback)  
**Label Font:** Inter

**Character:** The heading face adds a graceful, editorial quality without changing the practical tone of the copy. Inter carries navigation, form labels, and paragraph text with a steady, compact rhythm.

### Hierarchy
- **Display** (700, 1.875rem to 3rem, 1.2): Hero title, centered on smaller screens and left-aligned at large widths.
- **Headline** (700, 1.875rem to 2.25rem, 1.2): Section headings.
- **Title** (700, 1.5rem to 2rem, 1.2): Card and subsection headings.
- **Body** (400, 1rem to 1.125rem, 1.6): Service descriptions, explanatory copy, and form text.
- **Label** (700, 0.875rem, tracked, uppercase): Section eyebrows such as “Tentang Kami” and “Hubungi Kami.”

**The Two-Voice Rule.** Keep Cormorant Garamond for headings and Inter for functional and reading text.

## Layout

Sections use centered containers with a maximum width of 80rem and 1.5rem horizontal padding, widening to 2rem on large screens. The primary page rhythm uses 6rem of vertical section padding, increasing to 8rem at medium or large breakpoints; the CTA section is slightly tighter. Content begins in a single column, then uses two-column grids or side-by-side layouts at medium and large breakpoints. The header is sticky and 5rem tall, with desktop navigation appearing at the large breakpoint.

## Elevation & Depth

The system uses a soft, layered approach. Cards and portfolio tiles sit just above the page surface, with a stronger shadow on hover. The sticky header uses a medium shadow, while the portfolio modal uses the strongest shadow to separate it from the page. Rose and mulberry overlays add depth to photography without introducing another palette.

### Shadow Vocabulary
- **Card Rest** (`0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`): Service and contact cards at rest.
- **Card Hover / Header** (`0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`): Hovered cards and the sticky header.
- **Modal** (`0 25px 50px -12px rgb(0 0 0 / 0.25)`): Portfolio detail overlay.

**The Soft Lift Rule.** Keep cards gently elevated; use the stronger shadow only for hover, the fixed header, and overlays.

## Shapes

Pill-shaped buttons and badges contrast with softly rounded 1rem cards, image tiles, and modal panels. Form fields remain square-cornered and use a pale blush border. Images are clipped to rounded containers where they appear as portfolio cards or within the modal.

## Components

### Buttons
- **Character:** Soft and welcoming.
- **Primary:** Deep mulberry fill, white text, pill shape, and 0.75rem × 1.5rem padding. The default size uses medium text; the compact header action uses smaller padding.
- **Hover / Focus:** Primary buttons change to black cherry on hover. Outline buttons get a soft blush fill. Keyboard focus uses a 3px dusty-rose outline with a 3px offset.
- **Outline:** Transparent background, deep-mulberry border and text, pill shape.

### Chips
- **Style:** Portfolio badges use a pill silhouette with dusty rose fill and white text; alternate styles use pale mulberry text or a thin rose border.

### Cards / Containers
- **Corner Style:** 1rem radius.
- **Background:** White or the page surface.
- **Shadow Strategy:** A light shadow at rest, increasing on hover; soft blush borders appear on service and contact cards.
- **Internal Padding:** 2rem on service and contact cards.

### Inputs / Fields
- **Style:** White surface, soft-blush border, square corners, and 0.75rem × 1rem padding.
- **Focus:** A 1px deep-mulberry focus ring; global keyboard focus outlines remain visible.
- **Error / Disabled:** Feedback text uses red for errors and green for success; disabled buttons lower opacity and stop pointer interaction.

### Navigation
- **Style:** Sticky white header, 5rem tall, logo on a black-cherry plate. Desktop links use black-cherry text with a mulberry underline on hover. The mobile menu opens below the header as a light panel with deep-mulberry links.
- **Actions:** The compact primary action sits beside desktop links; the mobile menu contains the corresponding action.

### Portfolio Modal
The image-led portfolio modal uses a white, rounded panel over a translucent deep-mulberry backdrop with blur. It supports a close control, image browsing, and a stronger shadow than regular cards.

## Do's and Don'ts

### Do:
- **Do** keep Cormorant Garamond headings distinct from Inter reading and interface text.
- **Do** use dusty rose for primary actions and restrained accents, with deep mulberry for contrast.
- **Do** keep cards softly elevated and reserve the strongest depth for overlays.
- **Do** preserve visible keyboard focus and reduced-motion support.

### Don't:
- **Don't** replace the rose, mulberry, blush, and black-cherry palette with unrelated accent colors.
- **Don't** give form fields the rounded pill shape used by buttons and badges.
- **Don't** invent customers, endorsements, or tailoring claims when extending portfolio content.

