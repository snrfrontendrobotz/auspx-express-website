# Contributing Guide

## Coding Conventions

- **Server Components by default**: Keep components as React Server Components unless client-side interactivity (`"use client"`) is strictly required. Push `"use client"` boundaries as low in the component tree as possible.
- **Focused components**: Keep components small, single-purpose, and easy to read. Extract shared logic into `src/lib/` or feature-specific helpers.
- **Accessible HTML**: Use semantic HTML elements (`<main>`, `<nav>`, `<header>`, `<footer>`, `<button>`, etc.), proper heading hierarchy, descriptive `alt` text for images, and keyboard-accessible interactive controls.
- **Strict TypeScript**: All code must pass `npm run typecheck` with `strict: true` and `noUncheckedIndexedAccess: true`. Avoid `any` and prefer explicit types at module boundaries.
- **Imports**: Use the `@/*` path alias for imports from `src/` (e.g., `@/components/ui/...`).

## Review Checklist

Before opening a pull request or completing a task, verify:

1. `npm run typecheck` passes with no errors.
2. `npm run lint` passes with no errors or warnings.
3. `npm run build` succeeds.
4. New components follow Server Component defaults and accessible HTML practices.
