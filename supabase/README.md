# Supabase

This directory contains the versioned AFI data platform foundation.

- Project: `afi-mobility`
- Project reference: `qavmvrfcqtlsfssdzlmw`
- API URL: `https://qavmvrfcqtlsfssdzlmw.supabase.co`
- Region: East US (Ohio)

The publishable key belongs in the deployment environment as `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Database passwords, direct connection strings, and service-role credentials must never be committed.

- `migrations/` — schema, indexes, functions, triggers, and RLS policies.
- `functions/` — narrowly scoped server-side functions when database/server actions are insufficient.
- `seed/` — deterministic, internally coherent Phase 0 synthetic data.
- `tests/` — RLS isolation, state transition, inventory, procurement, and idempotency tests.

Every exposed table must have RLS enabled and ownership-aware policies. UI hiding is never authorization. Service-role credentials must remain server-side.
