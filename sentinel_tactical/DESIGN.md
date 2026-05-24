---
name: Sentinel Tactical
colors:
  surface: '#0b1510'
  surface-dim: '#0b1510'
  surface-bright: '#313c35'
  surface-container-lowest: '#07100b'
  surface-container-low: '#141e18'
  surface-container: '#18221c'
  surface-container-high: '#222c26'
  surface-container-highest: '#2d3731'
  on-surface: '#dae5dc'
  on-surface-variant: '#d3c4b1'
  inverse-surface: '#dae5dc'
  inverse-on-surface: '#28332d'
  outline: '#9c8f7d'
  outline-variant: '#4f4537'
  surface-tint: '#f4bd5f'
  primary: '#f4bd5f'
  on-primary: '#432c00'
  primary-container: '#b9882f'
  on-primary-container: '#3a2600'
  inverse-primary: '#7e5700'
  secondary: '#c2cba1'
  on-secondary: '#2c3315'
  secondary-container: '#444c2c'
  on-secondary-container: '#b4bd93'
  tertiary: '#21e371'
  on-tertiary: '#003916'
  tertiary-container: '#00a74e'
  on-tertiary-container: '#003112'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdeac'
  primary-fixed-dim: '#f4bd5f'
  on-primary-fixed: '#281900'
  on-primary-fixed-variant: '#604100'
  secondary-fixed: '#dee7bb'
  secondary-fixed-dim: '#c2cba1'
  on-secondary-fixed: '#171e04'
  on-secondary-fixed-variant: '#424a2a'
  tertiary-fixed: '#65ff91'
  tertiary-fixed-dim: '#21e371'
  on-tertiary-fixed: '#00210a'
  on-tertiary-fixed-variant: '#005323'
  background: '#0b1510'
  on-background: '#dae5dc'
  surface-variant: '#2d3731'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 34px
    fontWeight: '900'
    lineHeight: 38px
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '900'
    lineHeight: 32px
    letterSpacing: -0.04em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '800'
    lineHeight: 28px
    letterSpacing: -0.03em
  body-base:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '800'
    lineHeight: 14px
    letterSpacing: 0.15em
  data-mono:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  gutter: 12px
  margin-mobile: 10px
  margin-desktop: 18px
---

## Brand & Style

The design system is built on a philosophy of **Tactical Readiness**. It evokes the atmosphere of an official field report or a mission-critical operational dashboard. The aesthetic is disciplined, precise, and authoritative, prioritizing information density and rapid data ingestion over decorative whitespace.

The visual style is a hybrid of **Modern Corporate** and **Functional Brutalism**. It utilizes sharp-edged containers, high-contrast typography, and structural wireframes to create a UI that feels like specialized equipment. Every element must serve a functional purpose, rejecting "soft" design trends in favor of a rigid, grid-based hierarchy that communicates reliability under pressure.

**Emotional Response:**
- **Disciplined:** Every pixel follows a strict structural logic.
- **Alert:** High-contrast accents draw immediate attention to critical data.
- **Rugged:** The color palette and sharp geometry suggest durability and field-tested utility.

## Colors

The color palette is optimized for low-light environments and high-intensity focus, utilizing a **dark-mode-first** approach.

- **Primary Canvas:** Use `#050e09` (Deep Tactical Black) for the main background. Use `#000000` (Solid Black) for inset wells and input backgrounds to create depth without shadows.
- **Tactical Accents:** `#B5852C` (Tactical Gold) is the primary interactive color. It is used for high-priority callouts, active indicators, and thin structural dividers.
- **Surface Strategy:** `#111d15` (Dark Foliage Green) serves as the standard surface color for cards and panels.
- **Structural Borders:** `#3F4727` (Army Green) is used for all default wireframes and component boundaries to maintain structure without excessive contrast.
- **Status Indicators:** Status colors are high-vibrancy to ensure they break the muted background palette during critical events.

## Typography

The typography system relies on a clear distinction between **Functional Data** and **Tactical Narrative**.

- **Space Grotesk:** Used for high-impact headlines and large metric values. The tight tracking mimics modern instrumentation.
- **Inter:** Used for all standard body copy and descriptive text. It provides maximum legibility against dark backgrounds.
- **JetBrains Mono:** The "system voice." Used for all labels, status chips, and technical data. All `label-caps` must be rendered in uppercase with wide tracking to ensure scanability.
- **Mobile Scaling:** Headline sizes reduce by approximately 15-20% on mobile viewports to maintain density without causing excessive line wrapping.

## Layout & Spacing

This design system uses a **Fixed-Fluid Hybrid** model based on a 4px grid rhythm.

- **Grid Strategy:** Layouts are constrained to a maximum width of 820px on desktop to mimic a handheld tactical terminal.
- **Density:** Spacing is intentionally compact. Use `md` (12px) for internal card padding and `sm` (8px) for related group items.
- **Breakpoints:**
  - **Mobile (< 760px):** Single-column layout. Margins are fixed at 10px to maximize screen utility.
  - **Desktop (>= 760px):** Multi-column metric grids (up to 3 columns). Margins increase to 18px.
- **Dividers:** Horizontal rules should be 1px thick. Use Tactical Gold for primary section breaks and Army Green for internal component separation.

## Elevation & Depth

Hierarchy is achieved through **Tonal Layering** and **Wireframe Outlines** rather than traditional shadows.

- **Stacking Logic:** 
  - Level 0: Deep Tactical Black (#050e09) - Main background.
  - Level 1: Solid Black (#000000) - Used for input wells and "hollow" sections.
  - Level 2: Dark Foliage Green (#111d15) - Standard card and panel surfaces.
- **Outlines:** Elevation is reinforced by 1px solid borders using Army Green (#3F4727). 
- **Active Focus:** Interactive or "Active" elements use a Tactical Gold (#B5852C) border.
- **Shadows:** Avoid soft shadows. If a "glow" is required for a critical alert, use a low-spread, high-intensity outer glow matching the status color (e.g., Tactical Red glow for Danger).

## Shapes

The shape language is **Sharp and Disciplined**. 

- **Corner Radius:** Elements default to a `soft` (4px - 8px) radius. This provides just enough refinement to feel modern while maintaining the rigid, technical feel of military hardware.
- **Interactive Elements:** Buttons and inputs should strictly adhere to the 4px (`rounded-sm`) radius to maintain a consistent silhouette.
- **Callouts:** Use bracket-style containers (e.g., `[ DATA ]`) for status labels instead of rounded pills to reinforce the terminal aesthetic.

## Components

- **Buttons:**
  - **Primary:** Solid Tactical Gold fill, Black text, uppercase monospace. Sharp corners.
  - **Secondary:** Transparent fill, 1px Tactical Gold border, Gold text.
  - **Action Height:** All interactive touch targets must have a minimum height of 48px.
- **Inputs:** 
  - Background is Solid Black (#000000). Border is Army Green. 
  - On focus, the border switches to Tactical Gold with a 2px inner-shadow glow.
- **Cards:** 
  - Must include a `label-caps` title in the top-left, optionally wrapped in brackets: `[ MISSION: STATUS ]`.
  - Background is always Dark Foliage Green (#111d15).
- **Chips & Status:**
  - Avoid pills. Use rectangular blocks with sharp corners and monospace text.
  - Use "Indicator Lights": A small 8px solid circle of the status color (Green/Amber/Red) placed next to the label.
- **Navigation:**
  - A persistent bottom bar with a 1px Gold top-border. 
  - Active states are indicated by a 2px high Gold horizontal line at the very top of the selected tab.
- **Body Map:**
  - SVG skeletal elements should use Army Green outlines. Selected regions transition to a Gold fill at 20% opacity with a solid Gold outline.