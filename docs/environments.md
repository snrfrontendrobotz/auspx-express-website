# Environment Configuration

This project uses standard Next.js environment conventions. All environment files live at the project root.

> **Note:** Hosting and backend services are managed outside this repository.

## Rules

- **Git & Secrets**: Local environment files (`.env.local`, `.env.*.local`, `.env`) are ignored by Git. Only `.env.example` is tracked, and it must contain variable names and safe placeholder values only—never real credentials.
- **Browser vs. Server**: Only prefix variables with `NEXT_PUBLIC_` if they are safe to expose in the browser. Keep all secrets and private keys server-side without the `NEXT_PUBLIC_` prefix.
- **`NODE_ENV`**: Keep `NODE_ENV` to Next.js-supported values (`development`, `production`, `test`). Do not use `NODE_ENV` to label staging or preview environments.

## Development (`.env.local`)

1. Copy `.env.example` to `.env.local` at the project root:
   ```bash
   cp .env.example .env.local
   ```
2. Update `.env.local` with local development values as needed.
3. Run `npm run dev`. Next.js loads `.env.local` automatically.

## Testing

- Supply test-only values using `.env.test.local` (ignored by Git) or inline/CI environment variables.
- Never use real or production credentials in test environments; use safe dummy or mock values only.

## Production

- Production environment variables will be configured directly in the hosting provider's dashboard when deployment is authorized.
- Do not create or commit production secret files (such as `.env.production` with real secrets) in the repository.

## Database migrations

The application API routes require the PostgreSQL tables defined in `src/db/schema.ts`.
Set `DATABASE_URL` to the target database in `.env.local` before running migrations:

```bash
npm run db:migrate
```

Apply migrations once to the production database before enabling application, support, or contact submissions. Do not run schema migrations as part of the Next.js build or commit database credentials.
