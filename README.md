# AFI Digital Platform

Phase 0 sales-demonstration repository for the connected AFI ecosystem:

- **Project Freedom proposal** — the existing interactive executive presentation at the repository root.
- **AFI Mobility** — the public U.S. brand, product, dealer, resource, and support experience.
- **AFI Intel** — the private operations, dealer, vendor, inventory, purchasing, shipping, accounting-integration, and intelligence platform.

## Repository status

The root application remains the deployed Project Freedom proposal while the AFI product monorepo is introduced under `apps/` and `packages/`. This preserves the live presentation during the transition.

```text
apps/
  website/       AFI Mobility public experience
  intel/         AFI Intel private operations platform
packages/
  ui/            shared visual primitives and design tokens
  auth/          identity, organizations, roles, and permissions
  database/      database clients, repositories, and generated types
  domain/        business workflows and state transitions
  types/         shared TypeScript contracts
  validation/    shared runtime schemas
  integrations/  accounting, shipping, email, and provider abstractions
  intelligence/  deterministic alerts, briefs, and recommendations
  config/        brand configuration and feature flags
  utilities/     shared formatters and helpers
supabase/
  migrations/    versioned schema and RLS changes
  functions/     server-side edge functions when required
  seed/          deterministic Phase 0 demo data
  tests/         RLS, isolation, and database workflow tests
docs/
  PRD.md          approved business/product authority
  ARCHITECTURE.md engineering implementation authority
  REPOSITORY.md   repo conventions and staged migration plan
```

## Source-of-truth order

1. Security requirements take precedence.
2. `docs/PRD.md` defines business intent.
3. `docs/ARCHITECTURE.md` defines implementation mechanics.
4. `docs/REPOSITORY.md` records repository decisions and unresolved assumptions.

## Current proposal

```powershell
npm install
npm run dev
npm run build
```

## Phase 0 constraints

- Synthetic data only.
- Core internal workflows must persist; only external providers may be mocked.
- No real QuickBooks, FedEx, UPS, customer, or confidential Affikim credentials.
- RLS and server-side authorization are release-blocking requirements.
- No B2C checkout in Phase 0.
- No dead buttons in the primary demo workflow.

