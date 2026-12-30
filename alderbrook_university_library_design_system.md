---
name: "Alderbrook University Library"
description: "A clean, authoritative academic mobile design system for Alderbrook University Library's book discovery and borrowing management app."
---

## Overview

Alderbrook University Library is a modern academic mobile application designed for university students on iOS and Android. The interface balances institutional authority with effortless daily usability: students can search the catalog, inspect book availability, borrow and renew titles, and manage their library account with minimal friction.

The visual language is **Academic Modernism**: crisp white cards (`#FFFFFF`) resting on a soft white canvas (`#F8FAFC`), anchored by Deep Navy Blue (`#142D4E`) for primary actions and institutional branding, Royal Blue (`#2563A6`) for active states and interactive links, and Light Blue (`#EAF3FC`) for subtle highlights and active navigation pills.

### Do's and Don'ts
- **Do** prioritize legibility, generous touch targets (minimum `44px × 44px`), and clear typographic hierarchy on every screen.
- **Do** keep the 5-item bottom navigation bar (`Home`, `Search`, `My Books`, `Notifications`, `Profile`) consistent across all top-level destinations.
- **Don't** use excessive gradients, decorative blobs, tiny text below `12px`, or overcrowded multi-column grids on mobile.
- **Don't** use color alone for status; always pair green (Available / Returned / Success), amber (Due Soon), and red (Overdue / Unavailable / Error) with clear text labels and icons.

## Colors

The palette preserves Alderbrook University's institutional colors in a light-mode-first system tuned for WCAG AA contrast.

- **Primary (`#142D4E`):** Deep Navy Blue for primary buttons, institutional headers, and key headings.
- **Secondary (`#2563A6`):** Royal Blue for links, active navigation icons, and secondary interactive controls.
- **Accent (`#EAF3FC`):** Light Blue for active navigation pills, category icon wells, and informational callouts.
- **Surface (`#F8FAFC`) & Surface Container (`#FFFFFF`):** Soft White page background paired with pure White elevated cards.
- **On-Surface (`#172B45`) & On-Surface Variant (`#64748B`):** Dark Navy for primary reading text and slate gray for metadata and captions.
- **Semantic Status:** Accessible Green (`#15803D`), Amber (`#B45309`), and Red (`#DC2626`) reserved strictly for availability, due-date status, and form feedback.

```yaml
colors:
  primary: "#142D4E"
  on-primary: "#FFFFFF"
  secondary: "#2563A6"
  on-secondary: "#FFFFFF"
  accent: "#F3F7FC"
  on-accent: "#142D4E"
  surface: "#FFFFFF"
  on-surface: "#142D4E"
  surface-container: "#FFFFFF"
  surface-container-low: "#F3F7FC"
  on-surface-variant: "#64748B"
  outline: "#CBD5E1"
  outline-variant: "#E2E8F0"
  unread: "#F0F4FF"
  on-unread: "#142D4E"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  error: "#DC2626"
  on-error: "#FFFFFF"
  error-container: "#FEE2E2"
  on-error-container: "#7F1D1D"
```

## Typography

**Inter** serves as the unified typeface across headlines, UI controls, and body copy for crisp legibility on mobile screens, paired with **JetBrains Mono** for ISBNs, call numbers, and library IDs.

```yaml
typography:
  headline-lg:
    fontFamily: "Inter"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.4px
  brand-title:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The mobile layout uses a single-column fluid grid (`390px` reference viewport) with `16px` horizontal page margins and a strict `4px`/`8px` spacing rhythm. Top headers respect mobile status safe areas, and scrollable content above the fixed bottom navigation bar includes `88px` of bottom clearance so no card or button is ever obscured.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 24px
  page-margin: 16px
```

## Elevation & Depth

Cards sit cleanly on the `#F8FAFC` background using subtle `1px` hairline borders (`outline-variant`) paired with soft ambient shadows (`0 2px 8px rgba(20, 45, 78, 0.05)`). Interactive surfaces use tonal shifts (`surface-container-low` / `accent`) rather than heavy drop shadows.

## Shapes

Rounded geometry communicates approachability without feeling playful: `16px` for primary feature cards and modals, `12px` for book cards, inputs, and primary buttons, `8px` for book cover thumbnails and compact chips, and `9999px` for status pills and avatar frames.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp, purposeful, and understated. Button presses and tab switches respond in `120ms`, while confirmation sheets and modal states enter in `200ms` with a gentle deceleration curve.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Helpful, clear, and academic—like a knowledgeable university librarian. Direct and respectful without bureaucratic jargon.
- **Capitalisation:** Sentence case for headings, labels, and body text; Title Case for book titles, academic departments, and proper nouns.
- **Button labels:** Action-oriented verb phrases (`Borrow Book`, `Renew Loan`, `Search Catalog`, `Sign In`) rather than generic labels.
- **Dates & identifiers:** Standard readable dates (`Dec 26, 2026`, `Due in 3 days`) and formatted ISBN-13 / Call Numbers in monospace.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
