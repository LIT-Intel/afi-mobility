# Repository Decisions

## Purpose

This file records how the attached AFI Master PRD and Technical Architecture are applied to this repository.

## Transitional layout

The existing root `app/` is the deployed Project Freedom executive proposal. It remains at the repository root during the product-platform bootstrap so the current live presentation and Sites deployment continue to work.

New product boundaries are established under:

- `apps/website` for AFI Mobility.
- `apps/intel` for AFI Intel.
- `packages/*` for shared UI, identity, database access, domain workflows, types, validation, integrations, intelligence, configuration, and utilities.
- `supabase/*` for versioned data infrastructure and security tests.

Moving the proposal into a third workspace package is deferred until the Sites deployment entrypoint is updated and verified. No files were moved during repository creation.

## Product authority

- `PRD.md` is the business/product authority.
- `ARCHITECTURE.md` is the implementation authority.
- Security rules override convenience or demo shortcuts.
- Unresolved product behavior must be recorded rather than silently invented.

## Phase 0 implementation order

1. Foundation: package contracts, design tokens, auth/RBAC/RLS, coherent demo data.
2. AFI Mobility: homepage, product catalog/detail/comparison, dealer locator/application, resources and support.
3. AFI Intel core: dashboard, actions, orders, products, inventory, dealers, activity and notifications.
4. Procurement: vendors, purchase orders, vendor portal and ASN.
5. Shipping: inbound/outbound shipments, tracking and mock carrier.
6. Accounting: integration center, invoices and mock QuickBooks provider.
7. Intelligence: deterministic alerts, recommendations and morning brief.
8. Demo polish: persona switching, animation, responsive behavior and the full acceptance story.

## Non-negotiable acceptance path

The primary demo must persist one connected story: public dealer application → executive approval → dealer creation → dealer order → inventory allocation → replenishment alert → purchase order → vendor acceptance → ASN → inbound inventory → outbound shipment → mock accounting sync → updated executive dashboard and intelligence brief.

## Open decisions

- Final hosting topology for the public website and protected Intel app.
- Production-versus-preview environment separation for the connected `afi-mobility` Supabase project (`qavmvrfcqtlsfssdzlmw`).
- Authentication provider configuration for production versus demo.
- Final AFI brand asset licensing and official product-data source.
- Whether the proposal remains in this repo long-term or moves to `apps/proposal` after the platform entrypoints are live.
