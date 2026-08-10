# Supabase

This directory will contain the versioned AFI data platform. No production project is connected at repository-creation time.

- `migrations/` — schema, indexes, functions, triggers, and RLS policies.
- `functions/` — narrowly scoped server-side functions when database/server actions are insufficient.
- `seed/` — deterministic, internally coherent Phase 0 synthetic data.
- `tests/` — RLS isolation, state transition, inventory, procurement, and idempotency tests.

Every exposed table must have RLS enabled and ownership-aware policies. UI hiding is never authorization. Service-role credentials must remain server-side.

