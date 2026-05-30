---
name: Deep Ocean Tech
colors:
  surface: '#041329'
  surface-dim: '#041329'
  surface-bright: '#2c3951'
  surface-container-lowest: '#010e24'
  surface-container-low: '#0d1c32'
  surface-container: '#112036'
  surface-container-high: '#1c2a41'
  surface-container-highest: '#27354c'
  on-surface: '#d6e3ff'
  on-surface-variant: '#bacac3'
  inverse-surface: '#d6e3ff'
  inverse-on-surface: '#233148'
  outline: '#85948e'
  outline-variant: '#3c4a45'
  surface-tint: '#38debb'
  primary: '#ffffff'
  on-primary: '#00382d'
  primary-container: '#5ffbd6'
  on-primary-container: '#00725e'
  inverse-primary: '#006b58'
  secondary: '#aeecff'
  on-secondary: '#003641'
  secondary-container: '#00d9ff'
  on-secondary-container: '#005b6c'
  tertiary: '#ffffff'
  on-tertiary: '#20304f'
  tertiary-container: '#d8e2ff'
  on-tertiary-container: '#556486'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#5ffbd6'
  primary-fixed-dim: '#38debb'
  on-primary-fixed: '#002019'
  on-primary-fixed-variant: '#005142'
  secondary-fixed: '#aeecff'
  secondary-fixed-dim: '#00d9ff'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5d'
  tertiary-fixed: '#d8e2ff'
  tertiary-fixed-dim: '#b6c6ed'
  on-tertiary-fixed: '#091b39'
  on-tertiary-fixed-variant: '#374767'
  background: '#041329'
  on-background: '#d6e3ff'
  surface-variant: '#27354c'
  text-primary: '#CCD6F6'
  text-muted: '#8892B0'
  bg-hover: '#233554'
  border-low-opacity: rgba(100, 255, 218, 0.1)
typography:
  display-xl:
    fontFamily: Geist
    fontSize: 80px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.5'
    letterSpacing: 0.05em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-desktop: 80px
  margin-mobile: 24px
  section-padding: 120px
---

## Brand & Style

The design system embodies a **Modern Dark & Web3** aesthetic, tailored for a high-fidelity personal brand in the AI and digital-human space. It evokes a sense of cinematic precision, technical authority, and "premium software" polish, reminiscent of industry leaders like Vercel or Stripe.

The style leverages **Kinetic Minimalism**:
- **Atmospheric Depth:** Layered surfaces using deep navy tones, glassmorphism, and ambient radial glows.
- **Precision Engineering:** High-contrast accents against a dark "void," utilizing subtle grid overlays and 1px borders to simulate data-driven interfaces.
- **Fluid Motion:** Emphasis on scroll-triggered reveals, staggered entrances, and micro-interactions like glowing border-follows and magnetic button effects.
- **Abstract Representation:** In place of photography, the system uses generative geometric patterns, mesh gradients, and monospace data snippets to convey technical sophistication.

## Colors

This design system uses a high-contrast dark palette optimized for OLED displays and professional "developer-centric" aesthetics.

- **Background Strategy:** The `neutral` color (#0A192F) serves as the primary canvas. `tertiary` (#112240) is used for container surfaces (cards/modals), creating a "stacked" hierarchy.
- **Accents:** A vibrant duo-tone cyan/teal gradient (`primary` to `secondary`) is reserved for high-priority actions, active states, and focus indicators.
- **Light Mode Transition:** When inverted, the background becomes a crisp off-white/light-gray, while the `primary` accent remains constant to maintain brand recognition, and text colors shift to deep slates for legibility.

## Typography

The system uses **Geist** for its geometric, technical precision and excellent legibility in dark modes. 

- **Headlines:** Use tight tracking (-0.02em to -0.04em) and semibold weights to create a "locked-in" professional look.
- **Mono Accents:** **JetBrains Mono** is used for small labels, tags, and section prefixes (e.g., `01. About`) to reinforce the "Tech-Minimalist" persona.
- **Scale:** Large display sizes should be used sparingly for hero sections, scaling down significantly for mobile to maintain a single-column flow without awkward line breaks.

## Layout & Spacing

The layout follows a **fluid grid** model based on an 8px rhythmic unit.

- **Grid:** 12-column system for desktop (1440px), collapsing to a single column for mobile (375px). 
- **Rhythm:** Generous vertical breathing room (120px–160px) between major sections to maintain a "minimalist" and "premium" feel.
- **Safe Areas:** Navigation uses a 100% fluid width with fixed horizontal margins of 80px on desktop to align with the core content container.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Glassmorphism** rather than traditional drop shadows.

- **Base Level:** `#0A192F` (Flat canvas).
- **Surface Level:** `#112240` (Used for cards and panels).
- **Interactive Depth:** Glassmorphism is applied to the sticky navigation and mobile overlays using a `backdrop-filter: blur(12px)` and a semi-transparent fill (`rgba(17, 34, 64, 0.85)`).
- **Glow Effects:** Instead of shadows, use "Ambient Glows." Hovering over a card should trigger a subtle radial glow of `rgba(100, 255, 218, 0.15)` and a 1px gradient border transition.

## Shapes

The system uses a "Rounded" language with specific overrides for consistency:
- **Cards & Modals:** 12px (`rounded-lg`) to provide a soft, modern container.
- **Buttons & Inputs:** 8px (Standard `rounded`) for a more precise, functional appearance.
- **Chips/Pills:** 100px (Full rounded) for status indicators and skill tags.

## Components

### Buttons
- **Primary:** Gradient background (`#64FFDA` to `#00D9FF`), black text for high contrast. On hover, apply a "light-sweep" animation.
- **Secondary/Outline:** 1px border of `#64FFDA` with transparent background. Hover triggers a subtle background fill of `rgba(100, 255, 218, 0.1)`.

### Cards
- **Project Cards:** Background `#112240`. On hover, translate -4px vertically and apply a 1px gradient border.
- **Visuals:** Use abstract geometric meshes or solid blocks with centered text labels; no photography.

### Inputs
- **Style:** Background `#112240`, 1px border of `rgba(100, 255, 218, 0.1)`. 
- **Focus:** Border color shifts to `#64FFDA` with a soft glow.

### Navigation
- **Desktop:** Floating glass bar. Active links feature a bottom-aligned accent line that animates in from the left.
- **Mobile:** Full-screen overlay with `#0A192F` background and staggered entrance animations for links.

### Feedback
- **Toasts:** Floating glass containers with an accent border and pulse icons for successful actions (e.g., "Resume Downloaded").