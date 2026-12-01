---
name: High-Contrast Kinetic Streetwear
colors:
  surface: '#0f131c'
  surface-dim: '#0f131c'
  surface-bright: '#353942'
  surface-container-lowest: '#0a0e16'
  surface-container-low: '#181c24'
  surface-container: '#1c2028'
  surface-container-high: '#262a33'
  surface-container-highest: '#31353e'
  on-surface: '#dfe2ee'
  on-surface-variant: '#c3c6d7'
  inverse-surface: '#dfe2ee'
  inverse-on-surface: '#2c3039'
  outline: '#8d90a0'
  outline-variant: '#434655'
  surface-tint: '#b4c5ff'
  primary: '#b4c5ff'
  on-primary: '#002a78'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#0053db'
  secondary: '#ffb2bf'
  on-secondary: '#660028'
  secondary-container: '#e00460'
  on-secondary-container: '#fff6f6'
  tertiary: '#7bd0ff'
  on-tertiary: '#00354a'
  tertiary-container: '#00759f'
  on-tertiary-container: '#e1f2ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#ffd9de'
  secondary-fixed-dim: '#ffb2bf'
  on-secondary-fixed: '#3f0016'
  on-secondary-fixed-variant: '#90003b'
  tertiary-fixed: '#c4e7ff'
  tertiary-fixed-dim: '#7bd0ff'
  on-tertiary-fixed: '#001e2c'
  on-tertiary-fixed-variant: '#004c69'
  background: '#0f131c'
  on-background: '#dfe2ee'
  surface-variant: '#31353e'
typography:
  display:
    fontFamily: Montserrat
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Montserrat
    fontSize: 38px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-lg:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 18px
    letterSpacing: 0.08em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.06em
  label-sm:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
  space-2xl: 4rem
---

## Brand & Style

This design system establishes a high-contrast athletic streetwear visual language, engineered for modern sneaker culture and footwear innovation. The visual tone is bold, architectural, and nocturnal, pairing structural slate foundations with vibrant energy pops.

### Brand Personality & Emotional Intent
- **Dynamic & Kinetic:** Evokes the tactile agility, speed, and precision of high-performance footwear drops.
- **Underground Technical:** Balances utilitarian technical specs with raw street culture aesthetics.
- **Premium Exclusivity:** Delivers high visual contrast, deliberate typography pacing, and deep dimensional layered canvases.

### Design Movement
The interface blends **Technical Brutalism** with **Sleek Cybernetic Glassmorphism**. Structural, high-contrast layouts provide utilitarian legibility, while controlled semi-translucent backdrops and razor-thin electric blue edge glows evoke synthetic nightlife and high-tech product engineering.

## Colors

The color architecture is built for nocturnal visual dominance, anchored in dark slate surfaces with high-energy technical accents.

### Palette Architecture
- **Primary (`#2563EB`):** Electric Blue acts as the system's structural anchor, reserved for primary actions, navigational status indicators, and prominent branding anchors.
- **Secondary (`#FF2D75`):** Hot Neon Pink provides punchy contrast for high-priority drops, limited-edition badges, promotional callouts, and critical transactional states.
- **Tertiary (`#38BDF8`):** Sky Cyan serves as a hyper-luminous accent for micro-interactions, active glow filters, and technical telemetry readouts.
- **Neutral Palette:**
  - `Canvas / Root Surface`: `#0B0F17` (Deep Obsidian Void)
  - `Card / Surface Container`: `#111827` (Charcoal Slate)
  - `Elevated Surface / Structural Borders`: `#1E293B` (Midnight Steel)
  - `High-Contrast Text / Readouts`: `#F8FAFC` (Pure Frost) and `#94A3B8` (Muted Steel Slate)

### Contrast & Energy Usage Rules
- Never use `#2563EB` or `#FF2D75` as expansive surface backgrounds. Reserve them strictly for interactive triggers, micro-badges, and focused accents.
- All body and metadata content defaults to `#F8FAFC` or `#94A3B8` against `#111827` surfaces to guarantee strict accessibility.

## Typography

The typographic hierarchy creates tension between geometric power and utilitarian precision.

### Type System Principles
- **Headlines (`Montserrat`):** High-impact, wide geometric forms deliver urban poster weight. All labels, tags, and major hero elements leverage heavier weights (700/800) with slight negative tracking on large scales, shifting to uppercase tracked treatment for small utility badges.
- **Body & Controls (`Inter`):** Renders analytical product metadata, sizing matrices, release alerts, and core interactions with zero distortion and neutral clarity.
- **Case Rhythms:** Product categories, release dates, and technical footwear specs utilize uppercase styling with wide tracking (`letterSpacing: 0.08em` to `0.1em`) to maintain an industrial spec-sheet aesthetic.

## Layout & Spacing

The layout structure mirrors dynamic editorial composition rather than conventional commerce grids.

### Grid & Composition Rules
- **Desktop (12 Columns):** Fluid columns with `1.5rem` gutters and dynamic outer margins capped at `1440px`. Product display showcases alternate between tight structural pairs (6-column splits) and heavy asymmetric hero spreads (8/4 splits).
- **Tablet (8 Columns):** Standardized `1rem` gutters with modular full-width horizontal scrolling blocks for rapid shoe drop exploration.
- **Mobile (4 Columns):** Strict `1rem` gutter and margin layout. Sticky bottom action sheets lock checkout and size selection within one-hand thumb range.

### Rhythm
Components adhere strictly to an 8-point structural system, using `space-xs` and `space-sm` for inline badges and spec pills, and `space-xl` through `space-2xl` to create monumental breathing space around flagship silhouette showcases.

## Elevation & Depth

Visual depth is achieved through translucent planar layering, crisp midnight borders, and directional neon edge halos rather than heavy blurred drop shadows.

### Atmospheric Tiers
1. **Canvas Surface (`#0B0F17`):** The ground plane. Pure void that absorbs light and makes shoe renderings detach from background space.
2. **Structural Panels (`#111827` at 85% opacity with `backdrop-filter: blur(16px)`):** Applied to cards, drop-down drawers, and navigation bars. Outlined with a continuous `1px` stroke of `#1E293B`.
3. **Active / Floating Overlays:** Flyouts, modal checkout sheets, and cart overlays employ an elevated dark tint (`#161F30` at 92% opacity) layered with a fine outer rim of `rgba(37, 99, 235, 0.4)`.

### Neon Glow System
- **Resting:** No diffuse outer shadow. Shapes rely entirely on `1px` architectural border lines.
- **Focus & Interaction Glow:** Interactive triggers and active shoe drop cards emit an electric neon corona using dual box shadows:
  - Electric Blue: `0 0 0 1px #2563EB, 0 0 20px -2px rgba(37, 99, 235, 0.45)`
  - Drop Launch / Hot Pink: `0 0 0 1px #FF2D75, 0 0 22px -2px rgba(255, 45, 117, 0.5)`

## Shapes

The shape system adopts a **Soft Industrial** geometry (`roundedness: 1`), keeping corner radii tight, deliberate, and structural.

### Radius Metrics
- **Base Components (`0.25rem` / `4px`):** Buttons, inputs, inline status chips, inventory sizing buttons, and spec pills.
- **Surface Cards (`0.5rem` / `8px`):** Product containers, visual galleries, drop cards, and persistent bottom-sheets.
- **Feature Modals (`0.75rem` / `12px`):** Top-level dialogues, full-screen product breakdown drawers.

Extreme circular pills are restricted entirely to micro-pills containing status indicators (e.g., live stock count dots).

## Components

### Buttons
- **Primary (Electric Shock):** Background `#2563EB`, text `#F8FAFC`, `font-family: Montserrat`, uppercase `label-lg`. Border: `1px solid rgba(56, 189, 248, 0.6)`. Hover initiates a vibrant glow expansion (`0 0 20px rgba(37, 99, 235, 0.6)`).
- **Secondary (Drop Launch):** Background `#FF2D75`, text `#FFFFFF`, uppercase bold. Used strictly for "Pre-Order", "Enter Draw", and limited drop releases.
- **Ghost/Outline:** Background `transparent`, border `1px solid #1E293B`, text `#F8FAFC`. On hover: border switches to `#2563EB` with subtle background tint `rgba(37, 99, 235, 0.1)`.

### Product Cards
- Built using `#111827` backplates with `1px solid #1E293B` boundaries.
- Footwear assets bleed over boundaries with high-contrast ambient contrast masks.
- Bottom card segments integrate size availability pills and live drop countdown counters in mono-spaced tracking.

### Chips & Stock Badges
- **Status Chips:** Flat dark backgrounds (`#0B0F17`) bounded by a hairline border (`1px`).
- **"In Stock" / "Drop Live":** Leading electric cyan or hot pink pulsing dot (`6px`) coupled with bold uppercase label styling (`label-sm`).
- **Shoe Size Selectors:** Modular squares with `0.25rem` radius. Inactive: `#111827` surface with `#94A3B8` text. Selected: `#2563EB` solid fill, crisp white typography, and subtle cyan perimeter glow.

### Form Inputs
- Background: `#0B0F17` inset with `1px solid #1E293B`.
- Typography: `Inter`, `14px`, text `#F8FAFC`, placeholder `#64748B`.
- Focus State: Border transitions instantaneously to `#38BDF8`, accompanied by an inner cyan light trace.

### Navigation Header
- Floating glass bar anchored with `backdrop-filter: blur(20px)` at `rgba(11, 15, 23, 0.85)`.
- Border-bottom: `1px solid rgba(30, 41, 59, 0.6)`.
- Quick-cart notification icon highlighted with a glowing `#FF2D75` counter badge.