# Design System

This document describes the centralized design tokens and reusable UI components introduced in Phase 3.3.

## Design Tokens

All tokens are defined as CSS custom properties in `src/app/globals.css`:

- **Brand Colors**: `--color-brand-navy`, `--color-brand-navy-dark`, `--color-brand-blue`, `--color-brand-blue-light`, `--color-brand-magenta`, `--color-brand-magenta-light`, `--color-brand-white`. The palette takes its navy, blue and magenta from the supplied logo.
- **Neutrals & Semantic Surfaces**: `--color-neutral-*`, `--color-text-primary`, `--color-text-secondary`, `--color-text-muted`, `--color-surface-page`, `--color-surface-subtle`, `--color-surface-muted`, `--color-surface-card`.
- **Borders & Focus**: `--color-border-default`, `--color-border-strong`, `--color-focus-ring` (used with `:focus-visible`).
- **Typography & Spacing**: `--font-sans`, `--font-mono`, `--text-xs` through `--text-3xl`, `--space-1` through `--space-16`, `--container-max` (`81rem`).
- **Motion**: `--transition-fast`, with `@media (prefers-reduced-motion: reduce)` disabling animations and transitions.

## Components

- **Layout (`src/components/layout/`)**:
  - `PageContainer` — Centers content with `--container-max` and responsive horizontal padding.
  - `SiteHeader` — Sticky responsive header with semantic `<nav>` and an accessible mobile menu toggle (`aria-expanded`, `aria-controls`) and a skip link.
  - `SiteFooter` — Semantic `<footer>` with copyright and navigation links.
- **UI Primitives (`src/components/ui/`)**:
  - `Button` — Variants (`primary`, `secondary`, `outline`, `ghost`) and sizes (`sm`, `md`, `lg`).
  - `FormControls` — `FormField`, `Input`, `Select`, and `Textarea` with accessible labels, hints, and `aria-invalid` / `role="alert"` error messages.
  - `Card` — `Card`, `CardTitle`, and `CardDescription`.
  - `Badge` — Variants (`neutral`, `navy`, `blue`, `magenta`).
  - `Alert` — Variants (`info`, `success`, `warning`, `error`) with `role="status"` or `role="alert"`.

## Preview Route

Visit `/design-preview` while running `npm run dev` to inspect all tokens and components together at desktop and mobile widths. This route is temporary and intentionally excluded from public navigation.
