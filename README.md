# Auspx Express Website

Frontend for the Auspx Express corporate website and digital portal previews, built with Next.js App Router and TypeScript.

## Prerequisites

- Node.js 20+ (tested on Node v24)
- npm 10+

## Setup

Install dependencies:

```bash
npm ci
```

Run the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Frontend routes

- Corporate pages cover the homepage, services, company and leadership, enterprises, insights and contact.
- `/careers` includes sample general application and applicant dashboard flows.
- `/portals` lists the corporate portals and their availability. `/support` includes sample request and tracking flows.
- `/design-preview/recruitment` contains a staff-facing prototype with example data.

The sample flows run in the browser. Live accounts, applications, ticketing and staff tools require backend integration. Public enterprise profiles, news, vacancies and final legal copy can be added once approved. The generated boardroom photograph is illustrative.

## Environment Setup

See [docs/environments.md](docs/environments.md) for development, testing, and production environment conventions.

## Design System

See [docs/design-system.md](docs/design-system.md) for design tokens, reusable components, and the `/design-preview` route.

## Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)

## Project Structure

```text
src/
  app/                  # Next.js App Router routes and layouts
  components/
    layout/             # Shared layout components
    ui/                 # Reusable UI primitives
  features/
    corporate/          # Corporate services feature modules
    careers/            # Careers feature modules
    portals/            # Portal feature modules
  lib/                  # Shared utilities and helpers
  types/                # Shared TypeScript types
public/
  brand/                # Auspx Express logo
  images/               # Website photography
docs/                   # Project documentation
```
