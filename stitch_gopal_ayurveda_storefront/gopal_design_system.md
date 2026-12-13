---
name: "Gopal Ayurveda"
description: "Warm editorial botanical e-commerce design system for Gopal, pairing deep forest green and ivory surfaces with refined serif typography."
---

## Overview

Gopal Ayurveda is a pure, traditional Ayurvedic wellness e-commerce storefront designed to feel like an apothecary rooted in heritage yet effortless to shop today. The interface pairs warm parchment-ivory grounds with deep botanical forest green anchors, crisp card surfaces, and generous editorial whitespace. It serves wellness-minded shoppers seeking authentic churnas, oils, tablets, syrups, and raw herbs, evoking calm trust, artisanal purity, and quiet confidence.

## Colors

The palette draws directly from the Gopal brand identity: deep botanical forest green (`#143020`) for primary actions, announcement strips, and dark editorial bands, balanced by warm ivory (`#FAF7EE`) and crisp alabaster (`#FFFFFF`) surfaces, with muted antique gold (`#8C784E`) reserved for subtle heritage accents.

- **Primary (`#143020`):** Deep forest green used for primary CTAs, active category pills, announcement bar, and dark story bands.
- **Surface (`#FAF7EE`):** Warm parchment-ivory ground matching the Gopal admin ecosystem, keeping long-scroll shopping calm and glare-free.
- **Accent (`#8C784E`):** Muted antique gold for star ratings, subtle borders, and heritage badges.

```yaml
colors:
  primary: "#143020"
  on-primary: "#FFFFFF"
  primary-container: "#1E422D"
  on-primary-container: "#F5FFF4"
  secondary: "#556158"
  on-secondary: "#FFFFFF"
  secondary-container: "#D9E6DA"
  on-secondary-container: "#131E17"
  tertiary: "#8C784E"
  on-tertiary: "#0E0E0E"
  tertiary-container: "#F3ECE0"
  on-tertiary-container: "#3D321B"
  accent: "#8C784E"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  background: "#FAF7EE"
  on-background: "#1A1C1A"
  surface: "#FAF7EE"
  on-surface: "#1A1C1A"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F5F1E5"
  surface-container: "#EFEAD9"
  surface-container-high: "#E7E1CE"
  surface-container-highest: "#DFD8C3"
  on-surface-variant: "#464B45"
  outline: "#727973"
  outline-variant: "#DCD5C3"
  inverse-surface: "#143020"
  inverse-on-surface: "#FAF7EE"
  inverse-primary: "#AECEB7"
```

## Typography

A dual-font editorial pairing anchors the brand: **Playfair** brings classic apothecary authority and delicate serif contrast to section titles and hero headlines, while **Poppins** provides clean, open-counter legibility for product cards, pack-size selectors, prices, and navigation. **Red Hat Mono** is reserved for SKU codes, batch numbers, and coupon codes.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 62px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair"
    fontSize: 38px
    fontWeight: 500
    lineHeight: 46px
    letterSpacing: -0.3px
  headline-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Playfair"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Playfair"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Poppins"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.6px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

The storefront uses a **Fixed-Max-Width Grid** (`1280px` container) on desktop with a 12-column CSS grid and `24px` gutters, collapsing to a single-column **Fluid Grid** with `16px` page margins on mobile. A strict `8px` spacing scale governs vertical rhythm, keeping generous `64px`–`80px` breathing room between editorial sections while keeping card internals compact.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal layering and crisp hairline borders** (`outline-variant` `#DCD5C3`) rather than heavy drop shadows. Product and concern cards sit on `surface-container-lowest` (`#FFFFFF`) over the warm `surface` (`#FAF7EE`) ground with subtle `1px` borders and ultra-soft ambient lift only on hover.

## Shapes

Shapes balance structured apothecary precision with organic warmth: `16px` (`rounded-lg`) for product and editorial cards, `8px`–`12px` for inputs and inner media frames, and full-pill (`rounded-full`) for primary CTA buttons, category circles, and pack-size chips.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, unhurried, and grounded. Button hovers and pack-size pill transitions respond within `150ms`, while hero carousel slide transitions and editorial reveals ease smoothly over `300ms` using `transform` and `opacity` only.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, grounded, and transparent—speaking from Ayurvedic tradition without mystic jargon. Write `"Cold-pressed Bhringraj & Sesame Oil"` rather than `"Magical hair elixir"`.
- **Capitalisation:** Sentence case for headlines, section titles, and button labels (`"Shop best sellers"`, `"Explore our story"`); uppercase tracked labels (`label-sm`) only for subtle metadata tags.
- **Button and action labels:** Action-oriented verb phrases (`"Add to bag"`, `"Shop by concern"`, `"Read our story"`).
- **Numbers, dates, and units:** Indian Rupee (`₹`) with `tabular-nums`, weight units in grams/ml (`50g`, `100g`, `200g`), and clear minimum-order thresholds.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
