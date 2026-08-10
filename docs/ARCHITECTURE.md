# AFI DIGITAL PLATFORM
## Technical Architecture & Codex Build Plan

**Product:** AFI Mobility + AFI Intel  
**Parent Company:** Affikim  
**U.S. Brand:** AFI Mobility  
**Platform:** AFI Intel  
**Document Type:** Technical Architecture / Engineering Implementation Specification  
**Primary Development Target:** OpenAI Codex  
**Phase:** Phase 0 Sales Demonstration  
**Prepared for:** Spark Digital  
**Date:** August 2026

---

# 1. PURPOSE OF THIS DOCUMENT

This document translates the AFI Digital Platform Master PRD into an executable technical implementation plan.

The Master PRD defines what the product must do.

This document defines:

- How the system should be structured
- How data should be modeled
- How applications should communicate
- How permissions should be enforced
- How the demo should be seeded
- How integrations should be abstracted
- How workflows should transition
- How tests should validate behavior
- In what order Codex should build the system
- What must be completed before moving to the next implementation stage

Codex should use both documents together.

If the documents conflict:

1. Security requirements take precedence.
2. The Master PRD defines business intent.
3. This document defines implementation mechanics.
4. Codex should document unresolved assumptions rather than silently inventing new product behavior.

---

# 2. CORE ENGINEERING PRINCIPLES

The platform must follow these principles.

## 2.1 One Platform, Multiple Experiences

AFI Mobility and AFI Intel are distinct applications but share:

- Authentication infrastructure
- Database
- Business-domain models
- Product data
- Dealer records
- Design tokens
- Validation schemas
- Integration framework
- Shared TypeScript types

They should not be separate standalone systems.

---

## 2.2 Persistent Workflows

The demo must not consist of disconnected screens.

Primary workflows must modify persistent application state.

Example:

Dealer application submitted on website.

↓

Record exists in database.

↓

AFI Intel shows application.

↓

Executive approves.

↓

Dealer record created.

↓

Activity event generated.

↓

Dashboard changes.

The same principle applies to orders, purchase orders, shipments, ASNs and integration simulations.

---

## 2.3 Secure by Default

Authorization must occur in multiple layers:

UI visibility

+

Server-side authorization

+

PostgreSQL RLS

Never treat UI hiding as access control.

---

## 2.4 Mock External Systems, Not Internal Business Logic

Allowed to mock:

- QuickBooks
- FedEx
- UPS
- Email provider
- AI model
- Payment provider

Do not mock:

- Dealer application persistence
- Purchase order status
- Inventory calculations
- Vendor isolation
- Order state
- ASN creation
- Shipment relationship
- Audit events
- Internal notifications

---

# 3. MONOREPO ARCHITECTURE

Use pnpm workspaces or equivalent.

Recommended structure:

```text
afi-platform/
│
├── apps/
│   │
│   ├── website/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── lib/
│   │   └── public/
│   │
│   └── intel/
│       ├── app/
│       ├── components/
│       ├── features/
│       ├── lib/
│       └── public/
│
├── packages/
│   │
│   ├── ui/
│   ├── auth/
│   ├── database/
│   ├── domain/
│   ├── types/
│   ├── validation/
│   ├── integrations/
│   ├── intelligence/
│   ├── config/
│   └── utilities/
│
├── supabase/
│   ├── migrations/
│   ├── functions/
│   ├── seed/
│   └── tests/
│
├── scripts/
│   ├── seed-demo.ts
│   ├── reset-demo.ts
│   └── validate-demo.ts
│
├── docs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── RBAC.md
│   ├── INTEGRATIONS.md
│   └── DEMO.md
│
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
├── tsconfig.base.json
└── README.md
```

---

# 4. APPLICATION RESPONSIBILITIES

## 4.1 apps/website

Responsible for:

- AFI Mobility public brand website
- Product browsing
- Dealer locator
- Dealer application
- Resources
- Support
- Company content
- Contact
- Public SEO

Must not contain internal AFI Intel logic.

---

## 4.2 apps/intel

Responsible for:

- Internal AFI operations
- Vendor portal
- Future dealer portal
- Orders
- Inventory
- Purchasing
- Shipments
- Accounting integration
- Reports
- Intelligence
- Administration

---

# 5. SHARED PACKAGES

## packages/ui

Reusable visual primitives.

Examples:

Button

Card

Dialog

Drawer

Table

DataTable

Tabs

Badge

Input

Select

Form controls

Timeline

Empty state

Skeleton

Metric card

Chart wrapper

---

## packages/auth

Authentication helpers.

Responsibilities:

Session retrieval

Current user

Current organization

Current role

Permission evaluation

Persona switching for demo

Authorization utilities

---

## packages/database

Database clients and typed repositories.

Responsibilities:

Supabase client factories

Server-side database access

Generated database types

Common queries

Transaction helpers

---

## packages/domain

Business logic.

This is one of the most important packages.

Organize by domain:

```text
domain/
├── dealers/
├── orders/
├── inventory/
├── purchasing/
├── vendors/
├── shipping/
├── accounting/
└── notifications/
```

Examples:

approveDealerApplication()

createOrder()

allocateInventory()

issuePurchaseOrder()

vendorAcceptPO()

createASN()

createShipment()

receiveShipment()

---

## packages/integrations

Provider abstractions.

```text
integrations/
├── accounting/
│   ├── types.ts
│   ├── provider.ts
│   ├── mock-quickbooks.ts
│   └── quickbooks.ts
│
├── shipping/
│   ├── types.ts
│   ├── provider.ts
│   ├── mock-shipping.ts
│   ├── fedex.ts
│   └── ups.ts
│
└── email/
```

Production providers may initially contain stubs.

Mock providers must function.

---

# 6. ENVIRONMENT VARIABLES

Recommended variables:

```text
NEXT_PUBLIC_APP_MODE=demo

NEXT_PUBLIC_WEBSITE_URL=
NEXT_PUBLIC_INTEL_URL=

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

DATABASE_URL=

DEMO_PERSONA_SWITCHING=true

QUICKBOOKS_ENABLED=false
QUICKBOOKS_CLIENT_ID=
QUICKBOOKS_CLIENT_SECRET=
QUICKBOOKS_REDIRECT_URI=

FEDEX_ENABLED=false
FEDEX_CLIENT_ID=
FEDEX_CLIENT_SECRET=

UPS_ENABLED=false
UPS_CLIENT_ID=
UPS_CLIENT_SECRET=

RESEND_API_KEY=

SENTRY_DSN=
NEXT_PUBLIC_SENTRY_DSN=
```

Never commit real secrets.

Provide `.env.example`.

---

# 7. DATABASE NAMING STANDARDS

Use:

snake_case table names.

snake_case columns.

UUID primary keys.

Plural table names.

Foreign keys named:

`entity_id`

Examples:

dealer_id

vendor_id

organization_id

order_id

---

# 8. ORGANIZATION MODEL

The architecture should support multiple organizations even though Phase 0 primarily uses AFI Mobility.

## organizations

Fields:

```text
id uuid pk
name text
slug text unique
organization_type text
status text
timezone text
default_currency text
logo_url text
created_at timestamptz
updated_at timestamptz
```

organization_type:

```text
INTERNAL
VENDOR
DEALER
```

The main AFI organization:

AFI Mobility USA

---

# 9. USER MODEL

Supabase manages authentication.

Application profile table:

## profiles

```text
id uuid pk references auth.users
organization_id uuid
first_name text
last_name text
display_name text
email text
phone text
status text
timezone text
avatar_url text
created_at timestamptz
updated_at timestamptz
```

---

# 10. RBAC TABLES

## roles

```text
id uuid pk
code text unique
name text
description text
is_system boolean
```

---

## permissions

```text
id uuid pk
code text unique
description text
```

---

## role_permissions

```text
role_id uuid fk
permission_id uuid fk

primary key(role_id, permission_id)
```

---

## user_roles

```text
user_id uuid fk
role_id uuid fk
organization_id uuid fk
created_at timestamptz
```

---

# 11. INITIAL ROLE DEFINITIONS

Create:

SUPER_ADMIN

EXECUTIVE

OPERATIONS

PURCHASING

WAREHOUSE

ACCOUNTING

SALES

SUPPORT

VENDOR_ADMIN

VENDOR_USER

DEALER_ADMIN

DEALER_USER

---

# 12. PERMISSIONS

Minimum permission catalog:

```text
dashboard.read

orders.read
orders.create
orders.update
orders.cancel

inventory.read
inventory.allocate
inventory.adjust
inventory.receive

purchasing.read
purchasing.create
purchasing.update
purchasing.approve

vendors.read
vendors.manage

dealers.read
dealers.manage
dealers.approve

shipments.read
shipments.create
shipments.update

accounting.read
accounting.sync
accounting.approve

documents.read
documents.upload

reports.read

intelligence.read

admin.users
admin.roles
admin.integrations
```

---

# 13. DEALER TABLES

## dealers

```text
id uuid pk
organization_id uuid fk
dealer_number text unique
company_name text
status text
website text
email text
phone text
pricing_tier text
credit_status text
territory text
approved_at timestamptz
created_at timestamptz
updated_at timestamptz
```

---

## dealer_locations

```text
id uuid pk
dealer_id uuid fk
name text
address_line_1 text
address_line_2 text
city text
state text
postal_code text
country text
latitude numeric
longitude numeric
is_primary boolean
created_at timestamptz
```

---

## dealer_applications

```text
id uuid pk
organization_id uuid fk
company_name text
website text
contact_first_name text
contact_last_name text
email text
phone text
number_of_locations integer
annual_sales_range text
service_capability boolean
territory text
product_categories jsonb
comments text
status text
submitted_at timestamptz
reviewed_by uuid
reviewed_at timestamptz
created_dealer_id uuid
created_at timestamptz
updated_at timestamptz
```

Statuses:

PENDING

UNDER_REVIEW

INFORMATION_REQUESTED

APPROVED

REJECTED

---

# 14. VENDOR TABLES

## vendors

```text
id uuid pk
organization_id uuid fk
vendor_number text unique
company_name text
status text
country text
default_lead_time_days integer
payment_terms text
currency text
on_time_rate numeric
quality_score numeric
created_at timestamptz
updated_at timestamptz
```

---

## vendor_contacts

```text
id uuid pk
vendor_id uuid fk
first_name text
last_name text
email text
phone text
title text
is_primary boolean
created_at timestamptz
```

---

# 15. PRODUCT TABLES

## products

```text
id uuid pk
organization_id uuid fk
name text
slug text unique
family text
description text
status text
is_serialized boolean
published boolean
created_at timestamptz
updated_at timestamptz
```

---

## product_variants

```text
id uuid pk
product_id uuid fk
sku text unique
name text
color text
configuration text
dealer_price numeric
internal_cost numeric
currency text
weight numeric
weight_unit text
length numeric
width numeric
height numeric
dimension_unit text
specifications jsonb
status text
created_at timestamptz
updated_at timestamptz
```

---

## product_accessories

```text
product_id uuid fk
accessory_product_id uuid fk

primary key(product_id, accessory_product_id)
```

---

# 16. WAREHOUSE MODEL

## warehouses

```text
id uuid pk
organization_id uuid fk
code text unique
name text
address_line_1 text
city text
state text
postal_code text
country text
active boolean
created_at timestamptz
```

---

# 17. INVENTORY BALANCES

Do not make this table the sole source of inventory history.

It is a current-state projection.

## inventory_balances

```text
id uuid pk
organization_id uuid fk
warehouse_id uuid fk
variant_id uuid fk
on_hand integer
allocated integer
reserved integer
damaged integer
quarantine integer
incoming integer
safety_stock integer
updated_at timestamptz
```

Calculated available:

```text
available =
on_hand
- allocated
- reserved
- damaged
- quarantine
```

Never manually store both available and its source values unless a strong reason emerges.

---

# 18. INVENTORY MOVEMENTS

## inventory_movements

```text
id uuid pk
organization_id uuid fk
variant_id uuid fk
quantity integer
movement_type text
from_warehouse_id uuid null
to_warehouse_id uuid null
reference_type text
reference_id uuid null
reason text
actor_user_id uuid null
created_at timestamptz
```

Movement types:

RECEIPT

ALLOCATION

DEALLOCATION

PICK

SHIPMENT

TRANSFER

ADJUSTMENT

RETURN

DAMAGE

QUARANTINE

RELEASE

---

# 19. INVENTORY RESERVATIONS

## inventory_reservations

```text
id uuid pk
organization_id uuid fk
variant_id uuid fk
warehouse_id uuid fk
order_id uuid fk
order_item_id uuid fk
quantity integer
status text
created_at timestamptz
released_at timestamptz
```

Statuses:

ACTIVE

FULFILLED

RELEASED

CANCELLED

---

# 20. SERIAL NUMBERS

## product_serials

```text
id uuid pk
organization_id uuid fk
variant_id uuid fk
serial_number text unique
status text
warehouse_id uuid null
dealer_id uuid null
order_id uuid null
shipment_id uuid null
warranty_start date null
warranty_end date null
created_at timestamptz
updated_at timestamptz
```

---

# 21. ORDER TABLES

## orders

```text
id uuid pk
organization_id uuid fk
order_number text unique
dealer_id uuid fk
status text
fulfillment_status text
payment_status text
currency text
subtotal numeric
tax numeric
shipping numeric
total numeric
order_date timestamptz
expected_ship_date date
billing_address jsonb
shipping_address jsonb
notes text
created_by uuid
created_at timestamptz
updated_at timestamptz
```

---

## order_items

```text
id uuid pk
order_id uuid fk
variant_id uuid fk
sku_snapshot text
product_name_snapshot text
quantity integer
allocated_quantity integer
shipped_quantity integer
unit_price numeric
line_total numeric
created_at timestamptz
```

Use snapshots for product name/SKU/pricing so historical orders remain stable if product metadata changes.

---

# 22. ORDER EVENTS

## order_events

```text
id uuid pk
order_id uuid fk
event_type text
from_status text null
to_status text null
actor_user_id uuid null
message text
metadata jsonb
created_at timestamptz
```

---

# 23. ORDER STATE MACHINE

Allowed transitions:

```text
DRAFT
  -> CONFIRMED
  -> CANCELLED

CONFIRMED
  -> ALLOCATED
  -> ON_HOLD
  -> BACKORDERED
  -> CANCELLED

ALLOCATED
  -> PICKING
  -> ON_HOLD
  -> CANCELLED

PICKING
  -> PACKED

PACKED
  -> READY_TO_SHIP

READY_TO_SHIP
  -> SHIPPED
  -> PARTIALLY_SHIPPED

PARTIALLY_SHIPPED
  -> SHIPPED

SHIPPED
  -> DELIVERED

DELIVERED
  -> CLOSED
  -> RETURNED
```

Domain function must reject invalid transitions.

---

# 24. CREATE ORDER FLOW

createOrder():

1. Validate dealer.
2. Validate active products.
3. Calculate totals server-side.
4. Create order.
5. Create items.
6. Create CREATED event.
7. Return order.

Do not trust totals calculated in browser.

---

# 25. ALLOCATE INVENTORY FLOW

allocateInventory(orderId):

For each order item:

1. Determine preferred warehouse.
2. Read available inventory.
3. Allocate up to requested quantity.
4. Create reservation.
5. Increment inventory_balances.allocated.
6. Create inventory movement ALLOCATION.
7. Update order item allocated quantity.
8. If all items fully allocated:
   order → ALLOCATED.
9. Otherwise:
   order → BACKORDERED or appropriate partial state.
10. Generate low-stock intelligence alert where applicable.

Run transactionally.

---

# 26. PURCHASE ORDER TABLES

## purchase_orders

```text
id uuid pk
organization_id uuid fk
po_number text unique
vendor_id uuid fk
status text
currency text
subtotal numeric
total numeric
issued_at timestamptz null
expected_production_date date null
expected_ship_date date null
expected_delivery_date date null
vendor_confirmed_at timestamptz null
notes text
created_by uuid
approved_by uuid null
created_at timestamptz
updated_at timestamptz
```

---

## purchase_order_items

```text
id uuid pk
purchase_order_id uuid fk
variant_id uuid fk
sku_snapshot text
product_name_snapshot text
quantity integer
received_quantity integer
shipped_quantity integer
unit_cost numeric
line_total numeric
created_at timestamptz
```

---

# 27. PURCHASE ORDER EVENTS

## purchase_order_events

```text
id uuid pk
purchase_order_id uuid fk
event_type text
from_status text
to_status text
actor_user_id uuid null
message text
metadata jsonb
created_at timestamptz
```

---

# 28. PO TRANSITIONS

```text
DRAFT
 -> PENDING_APPROVAL

PENDING_APPROVAL
 -> ISSUED
 -> DRAFT

ISSUED
 -> VENDOR_RECEIVED

VENDOR_RECEIVED
 -> VENDOR_ACCEPTED
 -> VENDOR_REJECTED
 -> CHANGE_REQUESTED

CHANGE_REQUESTED
 -> ISSUED
 -> CANCELLED

VENDOR_ACCEPTED
 -> IN_PRODUCTION

IN_PRODUCTION
 -> READY_TO_SHIP
 -> DELAYED

READY_TO_SHIP
 -> PARTIALLY_SHIPPED
 -> SHIPPED

PARTIALLY_SHIPPED
 -> SHIPPED

SHIPPED
 -> PARTIALLY_RECEIVED
 -> RECEIVED

PARTIALLY_RECEIVED
 -> RECEIVED

RECEIVED
 -> INVOICE_MATCHED

INVOICE_MATCHED
 -> CLOSED
```

---

# 29. VENDOR ACCEPT PO FLOW

vendorAcceptPurchaseOrder():

1. Authenticate vendor user.
2. Resolve vendor associated with user.
3. Fetch PO.
4. Verify PO vendor_id matches authenticated vendor.
5. Verify current status allows acceptance.
6. Record production date.
7. Record ship date.
8. Transition status.
9. Create PO event.
10. Create internal notification.
11. Create activity event.

Browser-provided vendor_id must never be trusted for authorization.

---

# 30. ASN TABLES

## asns

```text
id uuid pk
organization_id uuid fk
asn_number text unique
vendor_id uuid fk
purchase_order_id uuid fk
shipment_id uuid null
status text
carrier text
service text
tracking_number text null
bol_number text null
ship_date date
estimated_arrival date
package_count integer
pallet_count integer
total_weight numeric
weight_unit text
notes text
submitted_by uuid
submitted_at timestamptz
created_at timestamptz
updated_at timestamptz
```

---

## asn_items

```text
id uuid pk
asn_id uuid fk
purchase_order_item_id uuid fk
variant_id uuid fk
quantity integer
created_at timestamptz
```

---

# 31. ASN VALIDATION

An ASN must not ship more than:

PO quantity
minus
previously shipped quantity.

Validate server-side.

Reject negative or zero quantities.

Vendor must belong to PO.

---

# 32. CREATE ASN FLOW

createASN():

1. Authenticate vendor.
2. Verify PO ownership.
3. Validate PO status.
4. Validate quantities.
5. Create ASN.
6. Create ASN items.
7. Create inbound shipment.
8. Link shipment to ASN.
9. Increment PO shipped quantities.
10. Increment inventory `incoming`.
11. Add tracking events.
12. Change PO status appropriately.
13. Create internal operations notification.
14. Generate activity log.

Use transaction where practical.

---

# 33. SHIPMENT TABLES

## shipments

```text
id uuid pk
organization_id uuid fk
shipment_number text unique
direction text
shipment_type text
order_id uuid null
purchase_order_id uuid null
asn_id uuid null
dealer_id uuid null
vendor_id uuid null
status text
carrier text
service text
tracking_number text
bol_number text null
origin_address jsonb
destination_address jsonb
ship_date timestamptz null
estimated_delivery timestamptz null
delivered_at timestamptz null
currency text null
shipping_cost numeric null
created_at timestamptz
updated_at timestamptz
```

direction:

INBOUND

OUTBOUND

---

## shipment_items

```text
id uuid pk
shipment_id uuid fk
variant_id uuid fk
order_item_id uuid null
purchase_order_item_id uuid null
quantity integer
created_at timestamptz
```

---

## shipment_packages

```text
id uuid pk
shipment_id uuid fk
package_number text
weight numeric
length numeric
width numeric
height numeric
label_url text null
created_at timestamptz
```

---

# 34. TRACKING EVENTS

## tracking_events

```text
id uuid pk
shipment_id uuid fk
status text
event_time timestamptz
location text
description text
source text
created_at timestamptz
```

---

# 35. OUTBOUND SHIPMENT FLOW

createOutboundShipment(orderId):

1. Validate order status.
2. Validate allocation.
3. Build shipment request.
4. Call configured ShippingProvider.
5. In demo mode call MockShippingProvider.
6. Create shipment.
7. Create shipment items.
8. Update order shipped quantities.
9. Update inventory balances.
10. Create SHIPMENT inventory movements.
11. Fulfill corresponding reservations.
12. Add tracking events.
13. Transition order.
14. Create activity event.
15. Create dealer notification placeholder.

---

# 36. RECEIVE INBOUND SHIPMENT

receiveShipment(shipmentId):

For every inbound shipment item:

1. Validate shipment is inbound.
2. Validate quantities.
3. Reduce incoming inventory.
4. Increase on_hand.
5. Create RECEIPT movement.
6. Increment PO item received quantity.
7. Update serial numbers where applicable.
8. Update PO state.
9. Mark shipment delivered/received.
10. Generate activity events.

---

# 37. INVOICES

## invoices

```text
id uuid pk
organization_id uuid fk
invoice_number text unique
order_id uuid null
dealer_id uuid null
status text
currency text
subtotal numeric
tax numeric
total numeric
amount_paid numeric
balance_due numeric
due_date date
external_sync_status text
created_at timestamptz
updated_at timestamptz
```

---

## invoice_items

```text
id uuid pk
invoice_id uuid fk
variant_id uuid null
description text
quantity integer
unit_price numeric
line_total numeric
created_at timestamptz
```

---

# 38. VENDOR BILLS

## vendor_bills

```text
id uuid pk
organization_id uuid fk
vendor_id uuid fk
purchase_order_id uuid null
invoice_reference text
status text
currency text
total numeric
external_sync_status text
submitted_at timestamptz
approved_at timestamptz null
approved_by uuid null
created_at timestamptz
updated_at timestamptz
```

---

# 39. PAYMENTS

## payments

```text
id uuid pk
organization_id uuid fk
invoice_id uuid fk
amount numeric
currency text
payment_date timestamptz
payment_method text
external_reference text
created_at timestamptz
```

---

# 40. INTEGRATION TABLES

## integration_connections

```text
id uuid pk
organization_id uuid fk
provider text
status text
environment text
external_company_id text null
last_sync_at timestamptz null
last_success_at timestamptz null
last_error_at timestamptz null
metadata jsonb
created_at timestamptz
updated_at timestamptz
```

---

## integration_mappings

```text
id uuid pk
organization_id uuid fk
provider text
entity_type text
entity_id uuid
external_entity_type text
external_id text
created_at timestamptz
updated_at timestamptz
```

Unique composite:

provider + entity_type + entity_id

---

## integration_events

```text
id uuid pk
organization_id uuid fk
provider text
direction text
operation text
entity_type text
entity_id uuid null
status text
external_id text null
error_code text null
error_message text null
metadata jsonb
created_at timestamptz
```

---

# 41. SYNC JOBS

## sync_jobs

```text
id uuid pk
organization_id uuid fk
provider text
job_type text
status text
started_at timestamptz
completed_at timestamptz null
records_processed integer
records_failed integer
metadata jsonb
created_at timestamptz
```

---

# 42. ACCOUNTING PROVIDER CONTRACT

TypeScript conceptual contract:

```text
interface AccountingProvider {
  healthCheck(): Promise<IntegrationHealth>;

  syncCustomer(input: CustomerSyncInput):
    Promise<ExternalEntityResult>;

  syncVendor(input: VendorSyncInput):
    Promise<ExternalEntityResult>;

  syncItem(input: ItemSyncInput):
    Promise<ExternalEntityResult>;

  createInvoice(input: InvoiceSyncInput):
    Promise<ExternalEntityResult>;

  createBill(input: BillSyncInput):
    Promise<ExternalEntityResult>;

  getPayment(input: PaymentLookupInput):
    Promise<ExternalPaymentResult | null>;
}
```

---

# 43. MOCK QUICKBOOKS PROVIDER

Mock provider behavior must feel realistic.

Example:

`createInvoice()`

Returns:

```json
{
  "success": true,
  "externalId": "QB-INV-48291",
  "provider": "quickbooks",
  "syncedAt": "..."
}
```

Also:

Create integration_mapping.

Create integration_event.

Update invoice sync status.

Add activity feed event.

Use deterministic enough behavior for demo stability.

---

# 44. SHIPPING PROVIDER CONTRACT

```text
interface ShippingProvider {
  healthCheck(): Promise<IntegrationHealth>;

  getRates(
    input: ShippingRateRequest
  ): Promise<ShippingRate[]>;

  createShipment(
    input: CreateShipmentRequest
  ): Promise<CreateShipmentResult>;

  trackShipment(
    trackingNumber: string
  ): Promise<TrackingResult>;

  cancelShipment(
    shipmentId: string
  ): Promise<CancelShipmentResult>;
}
```

---

# 45. MOCK SHIPPING PROVIDER

For demo shipment creation:

Return:

Carrier

Service

Tracking number

Estimated delivery

Mock label URL

Initial tracking events

Example:

```text
carrier: FedEx
service: FedEx Freight Priority
tracking: 7829384021
```

Do not imply these numbers are real.

---

# 46. DOCUMENT TABLE

## documents

```text
id uuid pk
organization_id uuid fk
entity_type text
entity_id uuid
name text
file_name text
mime_type text
size_bytes integer
storage_path text
visibility text
uploaded_by uuid
created_at timestamptz
```

Visibility:

INTERNAL

VENDOR

DEALER

PUBLIC

---

# 47. NOTIFICATIONS

## notifications

```text
id uuid pk
organization_id uuid fk
user_id uuid null
role_code text null
notification_type text
severity text
title text
body text
entity_type text null
entity_id uuid null
read_at timestamptz null
created_at timestamptz
```

---

# 48. ACTIVITY LOG

## activity_logs

Use for human-friendly feeds.

```text
id uuid pk
organization_id uuid fk
actor_user_id uuid null
activity_type text
title text
description text
entity_type text
entity_id uuid
metadata jsonb
created_at timestamptz
```

---

# 49. AUDIT LOG

Separate from activity log.

Activity log is UX.

Audit log is compliance/security.

## audit_logs

```text
id uuid pk
organization_id uuid fk
actor_user_id uuid null
action text
entity_type text
entity_id uuid
before_data jsonb
after_data jsonb
metadata jsonb
created_at timestamptz
```

Audit entries should not be editable through normal application UI.

---

# 50. INTELLIGENCE ALERTS

## intelligence_alerts

```text
id uuid pk
organization_id uuid fk
type text
severity text
title text
description text
recommendation text
entity_type text
entity_id uuid
status text
metadata jsonb
created_at timestamptz
resolved_at timestamptz null
```

---

# 51. INTELLIGENCE ENGINE

Create deterministic rule functions.

Examples:

```text
evaluateInventoryRisk()

evaluateLatePurchaseOrders()

evaluateShipmentExceptions()

evaluatePendingDealerApplications()

evaluateVendorPerformance()

evaluateOrderExceptions()
```

Run:

On relevant mutations.

And optionally scheduled.

---

# 52. INVENTORY ALERT RULE

Pseudo logic:

```text
if inventory.available <= inventory.safety_stock:
    if no open alert exists for SKU:
        create HIGH inventory alert
```

If available is zero:

CRITICAL.

---

# 53. LATE PO RULE

If:

expected_delivery_date < today

AND

status not in:

RECEIVED

INVOICE_MATCHED

CLOSED

Generate late PO alert.

---

# 54. SHIPPING EXCEPTION RULE

If shipment status is EXCEPTION:

Generate alert.

If ETA is past and shipment not delivered:

Generate alert.

Avoid duplicate open alerts.

---

# 55. MORNING BRIEF

Dashboard endpoint should aggregate:

Open critical alerts

Orders shipping today

Late POs

Low-stock products

Pending dealer applications

Shipment exceptions

Vendor action items

Build human-readable summary from deterministic templates.

Example:

```text
Good morning, John.

3 items require attention today.

• C4 Blue is below safety stock.
• PO-10428 is four days late.
• Two dealer applications are awaiting review.
```

Future AI can replace the summarization layer.

---

# 56. API / SERVER ACTION ORGANIZATION

Recommended:

```text
features/
  orders/
    actions/
    queries/
    components/
    schemas/
```

Separate reads from mutations.

Queries:

getOrders()

getOrder()

getDashboardMetrics()

getInventory()

Mutations:

createOrder()

allocateOrder()

shipOrder()

---

# 57. TRANSACTION BOUNDARIES

Use database transactions around multi-step critical operations where possible.

Mandatory transactional behavior for:

Inventory allocation.

Inventory receipt.

Order shipment.

ASN creation.

Dealer approval.

PO issue/acceptance where multiple writes occur.

Do not allow half-completed business transactions.

---

# 58. DOMAIN ERROR TYPES

Create structured errors.

Examples:

UnauthorizedError

ForbiddenError

InvalidStateTransitionError

InsufficientInventoryError

ValidationError

EntityNotFoundError

IntegrationError

DuplicateOperationError

---

# 59. RLS POLICY MODEL

All business tables should enable RLS.

Internal users:

Access records where organization_id matches their AFI internal organization and permission allows action.

Vendor users:

Only rows associated with own vendor.

Dealer users:

Only rows associated with own dealer.

---

# 60. VENDOR OWNERSHIP RESOLUTION

Never authorize by:

```text
request.vendor_id
```

Resolve current user → profile → vendor association server-side.

Suggested vendor_users table:

```text
vendor_id uuid
user_id uuid

primary key(vendor_id, user_id)
```

---

# 61. VENDOR RLS EXAMPLE

Conceptual policy for purchase_orders:

Vendor can SELECT PO where:

```text
purchase_orders.vendor_id IN (
  SELECT vendor_id
  FROM vendor_users
  WHERE user_id = auth.uid()
)
```

Internal users follow separate policy.

---

# 62. DOCUMENT RLS

Vendor may access document when:

visibility = VENDOR

AND

entity belongs to user's vendor.

Dealer equivalent.

PUBLIC documents may be available from website where explicitly published.

---

# 63. DEMO PERSONA SWITCHING

Implement only in demo mode.

A SUPER_ADMIN demo session may switch effective persona.

Do not change actual authentication.

Store selected demo persona in secure server session/cookie.

Authorization helper returns an effective context only when:

APP_MODE=demo

AND

actual user is authorized demo administrator.

Display banner:

Viewing as Vendor Demo User.

---

# 64. WEBSITE ROUTES

Recommended Next.js route tree:

```text
/
├── products
│   ├── page.tsx
│   ├── s-series
│   ├── c-series
│   ├── se-series
│   └── [slug]
│
├── compare
├── dealers
├── become-a-dealer
├── why-afi
├── resources
├── support
├── company
└── contact
```

---

# 65. AFI INTEL ROUTES

```text
/dashboard

/orders
/orders/[id]

/inventory
/inventory/[variantId]

/purchasing
/purchasing/[id]

/products
/products/[id]

/vendors
/vendors/[id]

/dealers
/dealers/[id]
/dealers/applications
/dealers/applications/[id]

/shipping
/shipping/[id]

/accounting
/accounting/invoices
/accounting/bills

/documents

/reports

/intelligence

/admin
/admin/users
/admin/roles
/admin/integrations
```

---

# 66. VENDOR ROUTES

Same application, different layout/permissions.

```text
/vendor
/vendor/purchase-orders
/vendor/purchase-orders/[id]
/vendor/inventory
/vendor/shipments
/vendor/invoices
/vendor/documents
/vendor/performance
```

---

# 67. NAVIGATION RULES

Internal users see only permitted modules.

Vendor users should never see internal admin navigation.

Dealer users eventually receive dealer-specific shell.

Do not render unauthorized links and rely on error pages.

Both navigation and route authorization should enforce role restrictions.

---

# 68. DASHBOARD QUERY CONTRACT

Dashboard should return:

```text
{
  revenueMTD,
  openOrders,
  inventoryValue,
  availableUnits,
  openPOs,
  shipmentsInTransit,
  backorders,
  ordersReadyToShip,
  alerts[],
  recentActivity[],
  revenueSeries[],
  orderSeries[]
}
```

Use parallel queries where sensible.

---

# 69. DATA TABLE STANDARD

All operational data tables should provide consistent:

Search

Filters

Sort

Pagination

Column visibility where helpful

Row click

Loading state

Empty state

Error state

Status badges

---

# 70. STATUS DESIGN SYSTEM

Centralize status mapping.

Example:

```text
statusStyles = {
  DELIVERED: success,
  SHIPPED: info,
  DELAYED: warning,
  CANCELLED: danger
}
```

Never independently style the same status differently across modules.

---

# 71. NUMBER FORMATTERS

Central utilities:

formatCurrency()

formatNumber()

formatDate()

formatDateTime()

formatPercentage()

formatQuantity()

Do not manually format values across components.

---

# 72. WEBSITE PRODUCT DATA

Public site should read product data from database/API.

Do not maintain one duplicate product list in AFI website source and another in Intel.

Published products:

products.published = true.

Public DTO must exclude:

Internal cost.

Sensitive vendor information.

Unpublished documents.

---

# 73. DEALER APPLICATION API

Public endpoint:

POST `/api/dealer-applications`

Must:

Rate limit.

Validate payload.

Sanitize inputs.

Create application.

Create internal notification.

Return reference number.

No authentication required.

Do not expose internal dealer data.

---

# 74. DEALER APPROVAL TRANSACTION

approveDealerApplication(applicationId):

1. Verify permission.
2. Lock/read application.
3. Ensure status eligible.
4. Create dealer.
5. Create primary location if address present.
6. Update application APPROVED.
7. Link created_dealer_id.
8. Create audit log.
9. Create activity log.
10. Create notification.
11. Return dealer.

Avoid duplicate dealer creation if request is retried.

---

# 75. SEARCH ARCHITECTURE

Phase 0 global search can use Postgres.

Searchable:

order number

PO number

shipment number

tracking

dealer company

vendor company

SKU

product

invoice number

serial

No need for Elasticsearch in Phase 0.

---

# 76. DEMO DATA STRATEGY

Use deterministic seed fixtures with a fixed seed.

Example:

```text
SEED=afi-demo-v1
```

This prevents demos from unexpectedly changing after reset.

---

# 77. DEMO PRODUCT DATA

Create believable product families.

Prefer real AFI model naming already known:

S3

S4

C3

C4

SE

Accessories

Use production-verifiable specifications only when available.

If values are invented solely to demonstrate software behavior, mark them internally as DEMO.

---

# 78. DEMO DEALERS

Create synthetic dealers across major U.S. metros.

Examples:

Atlanta Mobility Solutions

Sunrise Mobility Center

Freedom Medical Equipment

Coastal Mobility Group

Evergreen Mobility

Metro Rehab Supply

All must be fictional.

Avoid accidental use of real organizations.

---

# 79. DEMO VENDORS

Synthetic examples:

AFI Global Manufacturing

Northstar Battery Systems

Precision Seating Components

Mobility Parts Group

Summit Electronics

Use fictional business information.

---

# 80. ORDER DISTRIBUTION

Generate orders across previous 90 days.

Statuses should include:

Closed

Delivered

Shipped

Ready to Ship

Backordered

On Hold

Confirmed

This creates useful dashboard variety.

---

# 81. PURCHASE ORDER DISTRIBUTION

Create:

Normal POs.

One late PO.

One awaiting vendor confirmation.

One in production.

One ready to ship.

One shipped.

One received.

These provide demo scenarios.

---

# 82. SHIPMENT DISTRIBUTION

Seed:

Delivered outbound shipments.

In-transit outbound.

Inbound vendor shipment.

One delayed shipment.

One exception shipment.

Populate tracking events realistically.

---

# 83. INTELLIGENCE DEMO CONDITIONS

Ensure seed creates:

Low inventory C4 Blue.

Late PO.

Pending dealer applications.

Shipment exception.

High-performing vendor.

At least one vendor deterioration trend.

Do not rely on random data accidentally creating these.

---

# 84. DASHBOARD DEMO NUMBERS

Calculate from seeded records.

Do not type:

Revenue MTD = $684,290

inside component.

Seed records so dashboard produces an appealing but believable result.

---

# 85. PRESENTATION RESET

Implement admin-only:

Reset Demo.

This calls protected seed reset mechanism.

Confirmation required.

Example:

```text
Reset AFI demo environment?

This restores original demonstration data.
```

Never expose in production.

---

# 86. DEMO SCENARIO HELPERS

Optionally provide a hidden presentation panel to jump to:

Dealer Application

New Dealer Order

Low Inventory

Vendor PO

ASN

Shipment

QuickBooks Sync

This helps during live presentation if navigation is interrupted.

Do not make it look like part of customer-facing production UI.

---

# 87. MOCK QUICKBOOKS SEED

Integration Center displays:

Connected.

Company:

AFI Mobility USA.

Seed sample sync history.

Examples:

Invoice synced.

Vendor bill created.

Payment received.

Item updated.

Use integration_events table.

---

# 88. INTEGRATION STATUS

Standard statuses:

DISCONNECTED

CONNECTING

CONNECTED

DEGRADED

ERROR

Use same values across integrations.

---

# 89. BACKGROUND JOB ABSTRACTION

Even if Phase 0 uses synchronous execution for simplicity, design functions so background job processing can be introduced.

Examples:

processQuickBooksWebhook()

reconcileQuickBooks()

refreshShipmentTracking()

runIntelligenceRules()

Do not tightly couple these operations to page requests.

---

# 90. QUICKBOOKS WEBHOOK FUTURE DESIGN

Production:

```text
Intuit
  ↓
Webhook endpoint
  ↓
Verify request
  ↓
Persist event
  ↓
Return success quickly
  ↓
Async worker
  ↓
Fetch updated object
  ↓
Update AFI
```

Include idempotency using provider event/entity identifiers.

---

# 91. QUICKBOOKS RECONCILIATION FUTURE DESIGN

Scheduled reconciliation:

Query changed entities since last successful sync.

Compare external records.

Repair missing updates.

Update integration health.

Log discrepancies.

Not required to call production API in Phase 0.

---

# 92. SHIPPING TRACKING FUTURE DESIGN

Scheduled worker:

Find shipments:

IN_TRANSIT

OUT_FOR_DELIVERY

EXCEPTION.

Call configured provider.

Normalize tracking events.

Insert only new events.

Update shipment.

Run exception intelligence rules.

---

# 93. NORMALIZED PROVIDER MODEL

Application should not care that FedEx and UPS payloads differ.

Normalize provider output to:

```text
TrackingResult {
  trackingNumber
  carrier
  status
  estimatedDelivery
  deliveredAt
  events[]
}
```

---

# 94. TEST DIRECTORY

Recommended:

```text
tests/
├── unit/
├── integration/
├── security/
└── e2e/
```

---

# 95. REQUIRED UNIT TESTS

State transition validation.

Order totals.

Inventory availability.

Inventory allocation.

PO status transitions.

ASN quantity validation.

Permission helper.

Intelligence rules.

---

# 96. REQUIRED INTEGRATION TESTS

Dealer approval.

Order allocation.

PO issue.

Vendor acceptance.

ASN creation.

Shipment creation.

Inventory receipt.

Mock QuickBooks invoice sync.

---

# 97. REQUIRED SECURITY TESTS

Vendor A cannot access Vendor B.

Dealer A cannot access Dealer B.

Vendor cannot access internal accounting.

Dealer cannot access vendor POs.

Unauthenticated user cannot access AFI Intel.

Normal user cannot access administration.

---

# 98. REQUIRED E2E TEST

Automate primary sales-demo path:

Website.

Submit dealer.

Intel login.

Approve dealer.

Create order.

Allocate order.

Create PO.

Switch vendor.

Accept PO.

Create ASN.

Switch operations.

View incoming shipment.

Create outbound shipment.

Open accounting.

Mock sync.

Return dashboard.

This test is release blocking.

---

# 99. UI ACCEPTANCE GATES

Before module is complete:

No raw unstyled browser forms.

Loading state exists.

Empty state exists.

Error state exists.

Success feedback exists.

Keyboard focus is visible.

Responsive layout does not break.

No obvious dead controls.

---

# 100. DATABASE ACCEPTANCE GATES

Every table:

Has primary key.

Correct foreign keys.

Indexes on common foreign keys.

Appropriate timestamps.

RLS enabled when exposed.

Migration included.

Generated TypeScript types updated.

---

# 101. CODEX BUILD EXECUTION RULE

Codex must work in sequential implementation blocks.

Do not attempt to build the full system in one generation.

At the end of each task:

Run lint.

Run typecheck.

Run relevant tests.

Fix failures.

Commit logical unit where repository tooling permits.

Document changed files.

Only then proceed.

---

# 102. TASK 001: REPOSITORY FOUNDATION

Build:

Monorepo.

Website app.

Intel app.

Shared packages.

ESLint.

Prettier.

TypeScript strict configuration.

Tailwind.

Shared UI primitives.

Environment validation.

Success criteria:

Both applications boot.

Shared UI imports work.

Lint passes.

Typecheck passes.

---

# 103. TASK 002: SUPABASE FOUNDATION

Create:

Supabase project configuration.

Initial migrations.

organizations.

profiles.

roles.

permissions.

role_permissions.

user_roles.

RLS baseline.

Seed roles.

Success:

Auth session loads.

Internal demo user authenticates.

Permissions resolve.

Unauthorized user rejected from Intel.

---

# 104. TASK 003: DESIGN SYSTEM

Build:

Colors.

Typography.

Spacing.

Buttons.

Forms.

Cards.

Tables.

Status badges.

Metric cards.

Navigation.

Intel sidebar.

Website header/footer.

Success:

Design looks consistent across applications.

---

# 105. TASK 004: PRODUCT DOMAIN

Build:

products.

product_variants.

product documents metadata.

Product seed data.

Public product queries.

Internal product list.

Internal product detail.

Success:

Website and Intel use same product database.

---

# 106. TASK 005: AFI MOBILITY HOMEPAGE

Build presentation-quality homepage.

Required sections from PRD.

Use real or authorized placeholder imagery strategy.

Success:

Homepage is suitable for executive demonstration.

---

# 107. TASK 006: WEBSITE PRODUCTS

Build:

Product catalog.

Family filtering.

Product page.

Comparison.

Success:

No checkout.

No public pricing unless specifically authorized.

Dealer-oriented CTAs visible.

---

# 108. TASK 007: DEALER SYSTEM

Build tables:

dealers.

dealer_locations.

dealer_applications.

Website dealer form.

Intel application list.

Application detail.

Approval workflow.

Success:

Website submission appears in Intel.

Approval creates dealer.

---

# 109. TASK 008: DEALER LOCATOR

Build:

Synthetic dealer seed.

ZIP/location search demo.

Dealer cards.

Success:

Search returns relevant synthetic dealer locations.

---

# 110. TASK 009: INTEL DASHBOARD SHELL

Build:

Sidebar.

Top bar.

Persona display.

Dashboard route.

Initial KPI framework.

Action Center.

Activity feed.

Success:

Responsive operational shell complete.

---

# 111. TASK 010: INVENTORY DOMAIN

Build:

warehouses.

inventory_balances.

inventory_movements.

reservations.

Seed inventory.

Inventory list/detail.

Success:

Available inventory calculations validated.

---

# 112. TASK 011: ORDERS DOMAIN

Build:

orders.

items.

events.

Order list.

Order detail.

Order creation.

State machine.

Success:

Create order persists.

State transitions validated.

---

# 113. TASK 012: INVENTORY ALLOCATION

Build:

allocateInventory().

Reservations.

Ledger movements.

Order status update.

Success:

Allocation integration tests pass.

---

# 114. TASK 013: VENDOR DOMAIN

Build:

vendors.

vendor_contacts.

vendor_users.

Vendor admin pages.

Vendor seed data.

RLS.

Success:

Vendor A/B security tests pass.

---

# 115. TASK 014: PURCHASING DOMAIN

Build:

POs.

PO items.

PO events.

Internal list/detail.

Create PO.

Approve.

Issue.

Success:

Valid state transitions.

---

# 116. TASK 015: VENDOR PORTAL

Build:

Vendor shell.

Dashboard.

PO list.

PO detail.

Accept/change request.

Success:

Vendor sees only own POs.

Acceptance updates internal portal.

---

# 117. TASK 016: ASN

Build:

asns.

asn_items.

Vendor ASN form.

Validation.

Internal ASN visibility.

Success:

Submitting ASN creates valid persisted record and related shipment.

---

# 118. TASK 017: SHIPPING DOMAIN

Build:

shipments.

shipment items.

packages.

tracking events.

MockShippingProvider.

Shipment pages.

Success:

Inbound and outbound shipment flows work.

---

# 119. TASK 018: RECEIVING

Build receiveShipment().

Update:

Incoming inventory.

On-hand.

PO received quantities.

Tracking/status.

Success:

Inventory math tests pass.

---

# 120. TASK 019: ACCOUNTING DOMAIN

Build:

invoices.

invoice items.

payments.

vendor bills.

Accounting overview.

Success:

Records connected to orders/POs.

---

# 121. TASK 020: MOCK QUICKBOOKS

Build:

AccountingProvider interface.

MockQuickBooksProvider.

integration tables.

Integration Center.

Sync invoice action.

Success:

Sync creates mapping/event and updates status.

Retry does not duplicate.

---

# 122. TASK 021: DOCUMENTS

Build:

Storage structure.

Document metadata.

Visibility rules.

Entity attachment.

Success:

Vendor cannot access internal-only files.

---

# 123. TASK 022: NOTIFICATIONS & ACTIVITY

Build:

notifications.

activity logs.

Top navigation notification center.

Relevant workflow events.

Success:

Major mutations appear in activity feed.

---

# 124. TASK 023: AFI INTELLIGENCE

Build:

Rule engine.

Inventory alerts.

Late POs.

Shipment exceptions.

Pending applications.

Morning Brief.

Intelligence page.

Success:

Seed conditions automatically generate expected alerts.

---

# 125. TASK 024: REPORTING

Build:

Revenue trend.

Orders trend.

Inventory status.

Vendor performance.

Shipment status.

Dealer sales.

Success:

Charts derive from database.

---

# 126. TASK 025: DEMO PERSONA SWITCHER

Build secure demo-only role switching.

Success:

Switching vendor/internal experiences requires no repeated sign-in.

Production mode disables feature.

---

# 127. TASK 026: DEMO RESET

Build protected demo reset.

Success:

Original deterministic state restored.

---

# 128. TASK 027: PRIMARY DEMO E2E

Implement and test complete narrative.

Do not move to final polish until test passes reliably.

---

# 129. TASK 028: UI POLISH

Improve:

Typography.

Whitespace.

Transitions.

Charts.

Tables.

Empty states.

Mobile.

Tablet.

Presentation fidelity.

---

# 130. TASK 029: SECURITY REVIEW

Review:

RLS.

RBAC.

Secrets.

Public routes.

Storage.

Vendor isolation.

Dealer isolation.

Administration.

Fix all high-severity findings.

---

# 131. TASK 030: DEMO RELEASE

Deploy:

AFI Mobility Demo.

AFI Intel Demo.

Seed production-like demo database.

Create presentation credentials.

Test complete presentation manually.

---

# 132. CODEX PROGRESS FILE

Create:

`docs/BUILD_STATUS.md`

After each task update:

Status.

Files added.

Migrations added.

Tests.

Known issues.

Next task.

Example:

```text
TASK 012 — COMPLETE

Implemented:
- Inventory allocation service
- Inventory reservations
- Order allocation events

Tests:
- 8 passed

Known issues:
- None

Next:
TASK 013 Vendor Domain
```

---

# 133. DO NOT SKIP FAILED TESTS

Codex must not:

Comment out tests.

Mark tests skipped.

Delete tests because implementation fails.

Relax security assertions to make tests pass.

Fix underlying implementation instead.

---

# 134. DATABASE MIGRATION POLICY

Never edit old applied migrations to change behavior.

Create new migration.

Phase 0 local development may reset freely until baseline is stabilized.

Once shared deployment begins:

Treat migrations as immutable.

---

# 135. PERFORMANCE INDEXES

Add indexes for common lookups.

Examples:

orders.organization_id

orders.dealer_id

orders.status

order_items.order_id

inventory_balances.variant_id

purchase_orders.vendor_id

purchase_orders.status

shipments.tracking_number

shipments.status

integration_mappings.entity_id

notifications.user_id

activity_logs.created_at

---

# 136. UNIQUE CONSTRAINTS

At minimum:

products.slug

variants.sku

order_number

po_number

shipment_number

asn_number

invoice_number

serial_number

dealer_number

vendor_number

---

# 137. REFERENCE NUMBER GENERATION

Use database-safe service.

Do not use:

MAX(number) + 1

without locking.

For Phase 0 acceptable implementation:

Database sequence or counter table.

Display:

AFI-10842

PO-10428

ASN-20341

SHP-10849

---

# 138. TIMEZONE

Database:

UTC.

Organization:

America/New_York for AFI demo.

Display local times.

Never store ambiguous local timestamps for system events.

---

# 139. CURRENCY

Default:

USD.

Architecture supports currency code on financial objects.

Do not infer currency solely from organization.

---

# 140. PUBLIC SEO

Website:

Indexable.

Intel:

Noindex.

Intel pages should emit:

robots noindex, nofollow.

Authentication pages also preferably noindex.

---

# 141. ERROR MONITORING

Prepare Sentry-compatible boundary.

Capture:

Frontend errors.

Server errors.

Integration failures.

Do not send secrets or confidential documents in error context.

---

# 142. LOGGING

Use structured logs.

Example:

```json
{
  "event": "purchase_order.vendor_accepted",
  "po_id": "...",
  "vendor_id": "...",
  "request_id": "..."
}
```

Avoid random console logging in production code.

---

# 143. REQUEST ID

Generate request ID for significant server operations.

Propagate into logs and integration events.

Useful for future debugging.

---

# 144. DEMO RELIABILITY REQUIREMENT

A sales demo cannot break because of random background behavior.

Therefore:

Demo mode should favor deterministic behavior.

Mock providers should not randomly fail unless manually triggered.

Seed reset must restore expected scenario.

---

# 145. OPTIONAL FAILURE SIMULATOR

Highly desirable.

Admin demo controls may simulate:

Carrier delay.

QuickBooks sync error.

Vendor delay.

Low inventory.

This allows demonstrating Action Center dynamically.

Only available in demo mode.

---

# 146. PRESENTATION MODE

Optional query or setting:

`?presentation=true`

Can:

Hide development indicators.

Collapse less useful controls.

Use cleaner screen layout.

Do NOT conceal required Demo Environment indicator entirely.

---

# 147. FUTURE B2B ORDERING

Dealer portal must eventually support:

Dealer login.

Dealer pricing.

Order entry.

Inventory availability.

Order history.

This is NOT required for full Phase 0 implementation.

Do not design current order schema in a way that prevents dealer-created orders.

Include:

created_by_user_id

source

Possible source values:

INTERNAL

DEALER_PORTAL

IMPORT

API

---

# 148. FUTURE EDI

Architecture should allow future inbound orders from EDI/API.

Do not implement now.

Order domain service should accept normalized order input so future sources can reuse it.

---

# 149. FUTURE B2C

Do not implement.

Future architecture may add:

CUSTOMER organization/user models.

Payments.

Consumer tax.

Checkout.

But no Phase 0 code should assume direct-to-consumer sales.

---

# 150. FUTURE WARRANTY

Serial-number model enables future:

Warranty registration.

Warranty cases.

Repairs.

Recall tracing.

Dealer service.

Do not build full module now.

---

# 151. FUTURE MOBILE WAREHOUSE

Inventory API should eventually support:

Barcode scanning.

Receiving.

Picking.

Cycle counts.

No native mobile app required now.

---

# 152. FUTURE AI

Future AI service should never directly mutate critical operational data without controlled action confirmation.

Pattern:

AI recommends.

User reviews.

Domain service executes.

Example:

AI:

Create PO for 24 C4 Blue units.

User:

Review Draft PO.

User clicks Approve.

System executes normal PO workflow.

---

# 153. CRITICAL DEMO ACCEPTANCE MATRIX

AFI Mobility homepage:

REQUIRED

Products:

REQUIRED

Product details:

REQUIRED

Dealer application:

REQUIRED

Dealer locator:

REQUIRED

Internal dashboard:

REQUIRED

Orders:

REQUIRED

Inventory:

REQUIRED

Purchase orders:

REQUIRED

Vendors:

REQUIRED

Vendor portal:

REQUIRED

ASN:

REQUIRED

Shipments:

REQUIRED

QuickBooks simulation:

REQUIRED

Intelligence:

REQUIRED

Reports:

HIGH PRIORITY

Dealer portal:

LIMITED/FUTURE

B2C:

EXCLUDED

---

# 154. FINAL TECHNICAL DEFINITION OF SUCCESS

The implementation succeeds when a presenter can demonstrate the following without explaining away broken behavior:

1. Visit AFI Mobility.

2. Experience a premium B2B manufacturer website.

3. Submit a dealer application.

4. Open AFI Intel.

5. See that application appear.

6. Approve the dealer.

7. Manage an order.

8. Allocate inventory.

9. Trigger a replenishment need.

10. Create and issue a PO.

11. Switch into the vendor experience.

12. Accept the PO.

13. Create an ASN.

14. Return to internal operations.

15. See inbound inventory.

16. Ship an order.

17. See tracking.

18. Simulate accounting synchronization.

19. See all relevant events reflected in dashboards and activity.

20. View AFI Intelligence identifying operational issues.

At that point, AFI leadership should no longer perceive the project as simply a website redesign.

They should perceive it as a connected digital operating system for the U.S. AFI Mobility business.

---

# 155. FIRST CODEX COMMAND

After placing both architecture documents into `/docs`, begin with:

Read `docs/PRD.md` and `docs/ARCHITECTURE.md` completely before modifying the repository.

Treat both documents as authoritative requirements.

Start with TASK 001 only.

Do not begin later tasks.

Before writing code:

1. Inspect the existing repository.
2. Identify existing framework/tooling.
3. Preserve useful existing work.
4. Create a concise implementation plan for TASK 001.
5. Implement it.
6. Run lint and typecheck.
7. Fix all failures.
8. Update `docs/BUILD_STATUS.md`.
9. Stop after TASK 001 and report what changed.

Do not implement production QuickBooks, FedEx, UPS, payment or B2C functionality.

Do not weaken security requirements.

---

# 156. SUBSEQUENT CODEX COMMAND

For each subsequent phase:

Continue the AFI Digital Platform build.

Read:

`docs/PRD.md`

`docs/ARCHITECTURE.md`

`docs/BUILD_STATUS.md`

Determine the next incomplete numbered task.

Implement that task only.

Preserve completed functionality.

Run all relevant tests, lint and typecheck.

Fix regressions before finishing.

Update BUILD_STATUS.md.

Do not skip tasks unless the architecture explicitly permits it.

END OF TECHNICAL ARCHITECTURE & CODEX BUILD PLAN