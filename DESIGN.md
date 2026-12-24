---
version: "alpha"
name: Velozenith
description: A private workspace for an athlete to record training and study, review the week and prepare source imports.
colors:
  bg: "#f7f5fa"
  paper: "#fff"
  ink: "#221e2b"
  muted: "#625c6c"
  primary: "#5d4193"
  on-primary: "#fff"
  accent: "#ebe1fa"
  on-accent: "#382358"
  tint: "#f2eef6"
  line: "#dbd5e3"
  hero: "#e7dbfa"
  hero-ink: "#332049"
  lane: "#9981b9"
  lane-ink: "#695382"
  dark:
    bg: "#17151c"
    paper: "#231f29"
    ink: "#f5effa"
    muted: "#c1b8cb"
    primary: "#d2b9fc"
    on-primary: "#37224e"
    accent: "#443451"
    on-accent: "#ecdcff"
    tint: "#302a37"
    line: "#514759"
    hero: "#3d304e"
    hero-ink: "#f4e8ff"
    lane: "#8c729f"
    lane-ink: "#ab8ac2"
typography:
  body: { fontFamily: Roboto, fontSize: 16px, fontWeight: 400, lineHeight: 1.5 }
  action: { fontFamily: Roboto, fontSize: 15px, fontWeight: 620 }
  metadata: { fontFamily: Roboto, fontSize: 13px }
rounded:
  field: 12px
  panel: 24px
  action: 25px
  dialog: 28px
  hero: 30px
spacing:
  nav-gap: 3px
  grid-gap: 16px
  hero-inset-min: 24px
  hero-inset-max: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.action}"
    rounded: "{rounded.action}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
    typography: "{typography.action}"
    rounded: "{rounded.action}"
  workspace:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
  panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  panel-outline:
    backgroundColor: "{colors.line}"
  source-row:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.muted}"
  selected-navigation:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  overview-header:
    backgroundColor: "{colors.hero}"
    textColor: "{colors.hero-ink}"
  rink-oval:
    backgroundColor: "{colors.lane}"
  track-outline:
    backgroundColor: "{colors.lane-ink}"
  workspace-dark:
    backgroundColor: "{colors.dark.bg}"
    textColor: "{colors.dark.ink}"
  panel-dark:
    backgroundColor: "{colors.dark.paper}"
    textColor: "{colors.dark.ink}"
  panel-outline-dark:
    backgroundColor: "{colors.dark.line}"
  source-row-dark:
    backgroundColor: "{colors.dark.tint}"
    textColor: "{colors.dark.muted}"
  selected-navigation-dark:
    backgroundColor: "{colors.dark.accent}"
    textColor: "{colors.dark.on-accent}"
  overview-header-dark:
    backgroundColor: "{colors.dark.hero}"
    textColor: "{colors.dark.hero-ink}"
  rink-oval-dark:
    backgroundColor: "{colors.dark.lane}"
  track-outline-dark:
    backgroundColor: "{colors.dark.lane-ink}"
---

## Overview

Velozenith puts the training week and the “Add a record” action at the top of the athlete’s workspace. Its Material 3 Expressive direction uses lavender surfaces, rounded controls and a cropped rink oval with a finish stripe. Keep the illustration decorative and the session counts legible on their own.

## Colors

Use the palette for the selected appearance throughout the page, including dialogs. The token names match the CSS custom properties in the stylesheet. Use `bg` for the page, `paper` for panels, `ink` for content and `muted` for supporting text. Pair `primary` with `on-primary` for the main action. Use `accent` and `on-accent` for selection. Light, Dark and Use device setting are the three appearance choices.

## Typography

Use locally available Roboto, falling back to the Apple system font, Segoe UI and sans serif. The main heading scales with `clamp(38px, 4.2vw, 68px)` at weight 630. Panel titles use `clamp(20px, 1.6vw, 26px)` at weight 620. Use tabular numerals in the seven-day strip so dates and counts align.

## Layout

The desktop rail starts at 218px and narrows to 165px at 1080px. Pair the week picker with the selected day’s log in a full-width panel. Give the picker slightly more room using a 1.2 to 1 column ratio. Stack panels at 880px. At 700px switch to bottom navigation with Overview, Records, Sources and More. Keep content above the bottom bar and the device’s safe area.

## Elevation & Depth

Use a one-pixel outline around panels. A darker translucent backdrop puts focus on the active dialog. Keep the artwork inside the overview header so it cannot obscure the controls.

## Shapes

The header has the broadest corners. Use a pill for the main action, a 24px radius for panels and a 12px radius for fields. Group related source rows with tighter inner corners and rounded outer corners.

## Motion & Micro-interaction

Transition control colors over 180ms. Open dialogs with a 200ms fade and an 8px upward movement. Enable these effects only when the user’s motion preference permits them. Keep keyboard focus visible in both themes.

## Voice & Content Strategy

Use action labels such as “Add a record” and “Prepare a source import.” A zero in the weekly view means zero completed sessions logged for that period. Unavailable measurements stay unknown. Keep planned work in the notes and plans total. Label the state of each source where the athlete chooses it.

## Components

The primary button has a minimum height of 46px and can grow with its label. The weekly strip begins on Monday. Underline today’s date. Fill the selected day with the primary color and mark each saved day with a dot, including days with only a plan or note. Activating a date opens its day log. Each entry expands to show notes, provenance and available measurements. The recent-record list shows dates and self-report provenance. The Sources rows open import guidance. On phones, More opens the remaining destinations in a dialog.

## Do's and Don'ts

- Use text and control state alongside color to convey selection and source status.
- Keep the date, sport and record type visible where the athlete reviews an entry.
- Avoid sample performance numbers in live empty states.

The implementation is in [app/style.css](app/style.css).
