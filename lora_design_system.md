---
name: "ÉLORA — Modern Editorial Luxury"
description: "Warm, sophisticated editorial design system for ÉLORA, a luxury unisex hair and beauty salon."
---

## Overview

ÉLORA is a luxury unisex hair and beauty salon where contemporary artistry, professional expertise, and personal expression meet. The design system embodies **Modern Editorial Luxury**: warm, calm, confident, and architectural—never flashy, never black-and-gold cliché. Generous Warm Ivory negative space, Deep Espresso editorial typography, Soft Beige tonal sectioning, and restrained Champagne Gold hairline accents create an atmosphere of quiet, expensive permanence.

Target audience: discerning men and women aged 20–45 who value craftsmanship, personalized consultation, and unhurried personal care.

## Colors

The palette is anchored in **Warm Ivory** (`#F5F0E8`) as the dominant canvas (60%), paired with **Deep Espresso** (`#29231F`) for authoritative typography and primary actions (20%), **Soft Beige** (`#E5D9C9`) for subtle tonal sectioning (10%), **Champagne Gold** (`#B99A70`) strictly for hairline borders, small icons, and restrained highlights (5%), and **Pure White** (`#FFFFFF`) for elevated cards and visual breathing room (5%).

- **Do:** Keep Warm Ivory as the primary ground, Deep Espresso for primary buttons and headings, and Champagne Gold for 1px rules and subtle accents.
- **Don't:** Never use black-and-gold gradients, neon accents, glowing effects, or heavy drop shadows.

```yaml
colors:
  warm-ivory: "#F5F0E8"
  deep-espresso: "#29231F"
  champagne-gold: "#B99A70"
  soft-beige: "#E5D9C9"
  muted-taupe: "#74675B"
  pure-white: "#FFFFFF"
  accent: "#B99A70"
  success: "#2E5A3E"
  on-success: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  light:
    primary: "#29231F"
    on-primary: "#FFFFFF"
    secondary: "#B99A70"
    on-secondary: "#29231F"
    surface: "#F5F0E8"
    on-surface: "#29231F"
    surface-container: "#E5D9C9"
    on-surface-container: "#29231F"
    surface-card: "#FFFFFF"
    on-surface-card: "#29231F"
    surface-variant: "#E5D9C9"
    on-surface-variant: "#5C5248"
    outline: "#B99A70"
    outline-variant: "#D5C8B8"
```

## Typography

An editorial dual-font hierarchy pairs **Cormorant Garamond** for expressive, high-contrast serif headlines with **Lato** for clean, highly legible body copy, navigation, and uppercase tracked eyebrow labels. **Red Hat Mono** is reserved for tabular durations and price numerals where alignment matters.

Every display and headline level above `32px` defines a corresponding `-mobile` token at `32px` or below for responsive parity.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 70px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-xl:
    fontFamily: "Cormorant Garamond"
    fontSize: 48px
    fontWeight: 500
    lineHeight: 54px
    letterSpacing: -0.25px
  headline-xl-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.15px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 44px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0.2px
  body-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0.1px
  body-md:
    fontFamily: "Lato"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.15px
  body-sm:
    fontFamily: "Lato"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Lato"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 1.5px
  label-sm:
    fontFamily: "Lato"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 2px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
```

## Layout & Spacing

The layout uses a **12-column editorial grid** on desktop (`max-w-7xl` / 1280px container) with generous outer margins and asymmetrical splits (such as 5/7 or 7/5 image-text compositions). On tablet and mobile, multi-column editorial grids collapse gracefully to single-column or 2-column stacks while preserving generous vertical breathing room.

Spacing follows an **8px base scale** with a 4px half-step for micro-adjustments. Section vertical rhythm (`64px`–`96px`) is kept distinct from internal card padding (`24px`–`32px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is conveyed through **tonal surface shifts** (`Warm Ivory` → `Soft Beige` → `Pure White`) and **1px hairline borders** (`outline-variant` or `champagne-gold` at low opacity), rather than drop shadows. Cards use crisp 1px borders and minimal or zero shadow. Glassmorphism (`backdrop-blur`) is strictly avoided.

## Shapes

Restrained architectural geometry: sharp-to-subtle corners (`0px`–`4px`) for editorial photography, buttons, and cards. Excessive rounding (`rounded-2xl`, pills) is avoided to preserve a bespoke magazine aesthetic.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are unhurried, tactile, and understated—never bouncy or flashy. Color and opacity shifts on buttons and links settle smoothly; imagery scales subtly (`scale-105` over `500ms`) on hover inside overflow-hidden editorial frames.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
  image-reveal:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  drawer-slide:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, poised, artistic, and unhurried. Speaks directly to the guest's individuality without hype or generic spa clichés.
- **Capitalisation:** Title Case for editorial serif headings and service names; uppercase with wide tracking (`tracking-widest`) for eyebrow labels and primary CTA buttons; sentence case for body copy.
- **Terminology:** Always refer to appointments as "experiences" or "reservations", stylists as "artists" or "specialists", and pricing as "illustrative starting rates".
- **Placeholders:** Sample testimonials, INR pricing, salon address, phone, and WhatsApp numbers are clearly marked as illustrative/configurable placeholders.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
