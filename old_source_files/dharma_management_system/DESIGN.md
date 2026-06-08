---
name: Dharma Management System
colors:
  surface: '#fdf7ff'
  surface-dim: '#ded8e0'
  surface-bright: '#fdf7ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f2fa'
  surface-container: '#f2ecf4'
  surface-container-high: '#ece6ee'
  surface-container-highest: '#e6e0e9'
  on-surface: '#1d1b20'
  on-surface-variant: '#494551'
  inverse-surface: '#322f35'
  inverse-on-surface: '#f5eff7'
  outline: '#7a7582'
  outline-variant: '#cbc4d2'
  surface-tint: '#6750a4'
  primary: '#4f378a'
  on-primary: '#ffffff'
  primary-container: '#6750a4'
  on-primary-container: '#e0d2ff'
  inverse-primary: '#cfbcff'
  secondary: '#63597c'
  on-secondary: '#ffffff'
  secondary-container: '#e1d4fd'
  on-secondary-container: '#645a7d'
  tertiary: '#765b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#c9a74d'
  on-tertiary-container: '#503d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#cfbcff'
  on-primary-fixed: '#22005d'
  on-primary-fixed-variant: '#4f378a'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#cdc0e9'
  on-secondary-fixed: '#1f1635'
  on-secondary-fixed-variant: '#4b4263'
  tertiary-fixed: '#ffdf93'
  tertiary-fixed-dim: '#e7c365'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#594400'
  background: '#fdf7ff'
  on-background: '#1d1b20'
  surface-variant: '#e6e0e9'
typography:
  display-lg:
    fontFamily: Source Serif 4
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Source Serif 4
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Source Serif 4
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Work Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  headline-md-mobile:
    fontFamily: Source Serif 4
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

The design system is built to balance the rigorous operational requirements of a management platform with the spiritual warmth of a community service organization. It bridges the gap between professional administration and the humble spirit of *Seva* (selfless service).

The visual direction follows a **Modern Corporate** aesthetic with **Tactile** accents. It uses a modular, dashboard-oriented layout that prioritizes clarity and focus. The experience should feel reliable and structured for administrators, yet welcoming and grounded for volunteers (Sevadars). By utilizing distinct color profiles for different user roles, the system provides immediate cognitive orientation while maintaining a unified structural language.

## Colors

The color system is role-dependent to reinforce hierarchy and functional mindset:

*   **Super Admin (Authority):** Deep Navy (#1A237E) represents stability and high-level governance, accented by Gold (#C5A059) for prestige and wisdom.
*   **Admin (Operations):** Teal (#00695C) signifies balance and coordination, paired with Slate (#455A64) for a grounded, logistical feel.
*   **Sevadar (Service):** Warm Saffron (#EF6C00) evokes energy, devotion, and fire, grounded by Earthy Browns (#5D4037) representing humility and connection to the community.

Backgrounds remain primarily neutral (off-white/light gray) to ensure high contrast for bilingual text (Hindi and English).

## Typography

This design system utilizes a dual-font strategy. **Source Serif 4** provides an elegant, authoritative, and literary feel for headings and traditional titles, honoring the spiritual heritage of the organization. 

**Work Sans** is used for all functional data, forms, and navigation. It offers high legibility for both English and Hindi scripts at various weights. To ensure accessibility, the minimum body text size is 16px. Special attention is paid to line height in Hindi text to accommodate matras (diacritics) without overlapping.

## Layout & Spacing

The layout employs a **fixed-width container** for desktop (1280px) to maintain focus and a **fluid grid** for tablet and mobile. 

A strict 8px baseline grid ensures vertical rhythm. Dashboards utilize a 12-column grid system.
- **Desktop:** 24px margins, 24px gutters.
- **Tablet:** 16px margins, 16px gutters.
- **Mobile:** 16px margins, stack all multi-column components vertically.

Cards and modules should use `spacing.md` (24px) for internal padding to maintain an airy, calm feel even when data-heavy.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** and subtle ambient shadows. 

- **Level 0 (Base):** Neutral background (#F8F9FA).
- **Level 1 (Cards):** White surfaces with a very soft, low-opacity shadow (4% black, 8px blur) to differentiate from the background.
- **Level 2 (Active States/Modals):** High-contrast outlines in the role's secondary color or deeper shadows (12% black, 16px blur).

Avoid heavy skeuomorphism; depth should feel architectural and clean, using thin 1px borders (#E0E0E0) to define module boundaries.

## Shapes

The shape language is **Soft** and approachable but retains a professional structure. 
- **Standard Components:** 4px (0.25rem) corner radius for buttons and input fields to maintain a crisp, efficient look.
- **Containers/Cards:** 8px (0.5rem) corner radius for larger modules to soften the dashboard UI.
- **Icons:** Material Design "Rounded" style icons are used exclusively to mirror the soft corner radius of the UI.

## Components

### Buttons
- **Primary:** Solid background using the role’s primary color. White text. 4px border radius.
- **Secondary:** Outlined using the role’s primary color. 1px stroke.
- **Seva Action:** Saffron background with a slight elevation to encourage logging of service.

### Cards
- White background, 8px radius. 
- Use "Indicator Strips" (a 4px vertical bar on the left edge) in the role-specific primary color to categorize information at a glance.

### Inputs & Forms
- High-contrast labels (Work Sans Medium).
- 1px border (#E0E0E0) that thickens and changes to the role’s primary color on focus.
- Placeholder text must meet 4.5:1 contrast ratio.

### Chips & Tags
- Used for Seva categories (e.g., "Kitchen," "Sanitation," "Admin").
- Uses a "Pill" shape (fully rounded) with a light tinted background of the secondary role color.

### Lists
- Clean, 1px horizontal dividers. 
- High-density layouts for Super Admin tables; lower density with larger touch targets for Sevadar mobile views.