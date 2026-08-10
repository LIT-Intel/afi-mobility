# AFI DIGITAL PLATFORM
## Master Product Requirements Document

**Product:** AFI Mobility + AFI Intel  
**Parent Company:** Affikim  
**U.S. Brand:** AFI Mobility  
**Public Domain:** afimobility.com  
**Operations Platform:** AFI Intel  
**Document Type:** Product Requirements Document / Technical Build Specification  
**Phase:** Phase 0 Sales Demonstration  
**Status:** Approved for Prototype Development  
**Primary Development Target:** OpenAI Codex  
**Prepared for:** Spark Digital  
**Date:** August 2026

---

# 1. EXECUTIVE SUMMARY

Spark Digital will create a high-fidelity working demonstration of a new digital ecosystem for Affikim's United States business.

The ecosystem consists of two tightly connected products:

1. **AFI Mobility**
   A premium B2B public website for the United States mobility market.

2. **AFI Intel**
   A private operations, order, inventory, procurement, shipping, dealer, vendor, accounting-integration and business-intelligence platform.

Affikim remains the parent/manufacturer identity.

AFI Mobility becomes the primary U.S.-facing brand.

AFI Intel becomes the technology platform supporting AFI Mobility operations.

The Phase 0 objective is NOT to deploy a production ERP.

The objective is to build a polished, believable, functional sales demonstration showing Affikim leadership what the future AFI Mobility digital operation can become.

The demonstration must look and behave like production software while operating entirely with synthetic data and simulated external integrations.

No real Affikim accounting credentials, carrier credentials, customer information, financial information, production databases or confidential business information shall be required for Phase 0.

---

# 2. PRODUCT VISION

Create a connected digital operating ecosystem for AFI Mobility that combines:

- B2B brand presence
- Product marketing
- Dealer acquisition
- Dealer management
- Order management
- Inventory visibility
- Procurement
- Vendor collaboration
- Shipment management
- Accounting synchronization
- Document management
- Business reporting
- Operational intelligence

The system should feel significantly more modern than a traditional ERP.

The design philosophy is:

**Premium manufacturer experience on the outside. Intelligent operating system on the inside.**

AFI Mobility should feel comparable to a premium automotive or engineered-product manufacturer.

AFI Intel should feel comparable to a modern SaaS operating platform rather than legacy ERP software.

---

# 3. BRAND ARCHITECTURE

The platform must recognize three identities.

## 3.1 Affikim

Role:

Parent company and global manufacturer.

Affikim should be referenced appropriately within company history, manufacturing, engineering and global brand credibility.

Affikim is NOT the primary U.S. website identity.

---

## 3.2 AFI Mobility

Role:

Primary U.S.-facing mobility brand.

Primary domain:

afimobility.com

Target users:

- Mobility equipment dealers
- Medical equipment distributors
- Rehabilitation equipment providers
- Healthcare organizations
- Government procurement organizations
- Mobility professionals
- Existing AFI dealers
- Prospective AFI dealers

AFI Mobility is currently B2B.

DO NOT implement consumer ecommerce checkout during Phase 0.

---

## 3.3 AFI Intel

Role:

Private digital operating platform supporting AFI Mobility.

AFI Intel serves:

- AFI executives
- Operations personnel
- Sales personnel
- Purchasing personnel
- Warehouse personnel
- Accounting personnel
- Support personnel
- Vendors
- Eventually dealers

AFI Intel must share visual DNA with AFI Mobility while functioning as a significantly denser operational application.

---

# 4. PHASE 0 OBJECTIVE

Build a live demonstration that can be presented to Affikim leadership before execution of the final commercial agreement.

The demo must answer this question:

**What would AFI Mobility look like if its website, dealers, orders, inventory, vendors, shipments, accounting systems and operational intelligence were connected through one modern platform?**

The demo should generate the reaction:

**This could actually run our business.**

---

# 5. NON-GOALS FOR PHASE 0

Do NOT build:

- B2C checkout
- Real payment processing
- Production accounting synchronization
- Production QuickBooks writes
- Real shipping-label purchases
- Real customer data
- Full manufacturing MRP
- Payroll
- HR management
- Full CRM
- Complete warranty platform
- Native iOS application
- Native Android application
- International tax engine
- Advanced AI demand forecasting
- Full production carrier integration
- Production EDI
- Complete accounting system
- Every possible analytics report

Architecture may anticipate these capabilities.

They are not required for the demonstration.

---

# 6. SYSTEM OVERVIEW

The architecture consists of:

AFFIKIM
→ AFI Mobility
→ AFI Intel

AFI Mobility and AFI Intel share core platform services.

Logical architecture:

AFFIKIM
|
AFI MOBILITY
|
+-------------------------+
|                         |
PUBLIC WEBSITE          AFI INTEL
|                         |
Products                Operations
Dealer Acquisition      Orders
Dealer Locator          Inventory
Resources               Purchasing
Support                 Vendors
|                       Dealers
|                       Shipping
|                       Accounting
|                       Intelligence
+-----------+-------------+
            |
      Shared Platform
            |
   PostgreSQL / Supabase
            |
     Integration Layer
            |
+-----------+-------------+
|           |             |
QuickBooks FedEx/UPS    Email

---

# 7. REPOSITORY ARCHITECTURE

Use a monorepo.

Recommended structure:

afi-platform/

apps/
  website/
  intel/

packages/
  ui/
  auth/
  database/
  types/
  config/
  integrations/
  intelligence/
  validation/
  utilities/

supabase/
  migrations/
  seed/
  functions/
  policies/

docs/
  PRD.md
  ARCHITECTURE.md
  DATABASE.md
  RBAC.md
  INTEGRATIONS.md
  DEMO.md
  DESIGN_SYSTEM.md

Do not create independent repositories for the website and AFI Intel.

Shared components and business-domain types must be reusable.

---

# 8. RECOMMENDED TECHNOLOGY

Frontend:

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui or equivalent accessible component primitives

Backend:

- Supabase
- PostgreSQL
- Server-side API/application layer
- Supabase Edge Functions where appropriate

Authentication:

- Supabase Auth

Authorization:

- Application RBAC
- PostgreSQL Row Level Security
- Server-side permission validation

Storage:

- Supabase Storage

Hosting:

- Vercel

Email:

- Adapter architecture
- Demo adapter initially
- Resend-compatible production adapter later

Charts:

Use a high-quality React charting library appropriate for dashboard visualization.

Icons:

Use a consistent professional icon library.

Do not mix icon styles.

---

# 9. ENVIRONMENT MODES

The application must support explicit runtime environments.

At minimum:

APP_MODE=demo

APP_MODE=development

APP_MODE=production

Phase 0 uses:

APP_MODE=demo

Demo mode must prevent accidental production actions.

---

# 10. DEMO MODE REQUIREMENTS

When APP_MODE=demo:

Use synthetic:

- Customers
- Dealers
- Vendors
- Products
- Inventory
- Orders
- Purchase orders
- Invoices
- Bills
- Payments
- Shipments
- Tracking
- Revenue
- Accounting synchronization
- Intelligence alerts

External integrations must use mock adapters.

Demo mode must NOT:

- Send production QuickBooks writes
- Purchase real shipping labels
- Trigger actual vendor transactions
- Contact real customers
- Contain real financial information

Display a subtle:

**AFI Mobility Demonstration Environment**

indicator.

The indicator must not dominate the interface.

---

# 11. PUBLIC AFI MOBILITY WEBSITE

The public website is B2B.

It is NOT an ecommerce storefront.

Primary goals:

1. Establish AFI Mobility in the U.S.
2. Present AFI products professionally.
3. Communicate engineering and product quality.
4. Recruit dealers.
5. Support existing dealers.
6. Generate qualified inquiries.
7. Provide product resources.
8. Direct consumers toward authorized dealers without direct consumer checkout.

---

# 12. WEBSITE INFORMATION ARCHITECTURE

Primary navigation:

Products

Dealers

Why AFI

Resources

Support

Company

Contact

Primary CTAs:

Find a Dealer

Become a Dealer

Dealer Login

---

# 13. HOMEPAGE

Required sections:

### Hero

Large premium product imagery.

Brand statement.

Example placeholder:

**Mobility Engineered to Go Further**

Supporting copy emphasizing engineering, comfort, durability and dealer support.

CTA:

Explore AFI Mobility

Secondary CTA:

Become a Dealer

---

### Product Families

Cards for:

S Series

C Series

SE Series

Accessories

Cards must be visually premium and clickable.

---

### Why AFI

Communicate:

- Engineering
- Durability
- Comfort
- Range
- Suspension
- Product support
- Dealer network
- Manufacturing experience

---

### Dealer Partnership

Dedicated dealer recruitment section.

CTA:

Become an Authorized AFI Mobility Dealer

---

### Product Feature Story

Large visual storytelling section explaining a key engineering advantage.

---

### Support

Access:

Manuals

Brochures

Product documents

Support resources

---

### Company Heritage

Connect AFI Mobility to Affikim's manufacturing history without allowing the parent brand to overpower AFI Mobility.

---

# 14. PRODUCT CATALOG

Required demo product families:

S Series

C Series

SE Series

Accessories

Each product card should contain:

- Product image
- Model
- Short positioning
- Primary capabilities
- CTA

Do NOT display consumer ecommerce pricing.

---

# 15. PRODUCT DETAIL PAGE

Required components:

Product hero

Product name

Product positioning

Feature highlights

Specifications

Engineering sections

Lifestyle imagery

Available configurations

Accessories

Downloads

Manuals

Warranty/support links

Dealer CTA

Find Dealer CTA

Request Information CTA

---

# 16. PRODUCT COMPARISON

Provide comparison capability for demo products.

Comparison attributes may include:

Range

Weight capacity

Overall dimensions

Turning radius

Ground clearance

Battery

Motor

Suspension

Seat configuration

Terrain suitability

Accessory compatibility

Do not invent real specifications when production data is unavailable.

Demo-only specifications must be identified internally as synthetic fixtures.

---

# 17. DEALER LOCATOR

Provide interactive dealer-search demonstration.

Input:

ZIP code or location.

Return demo dealer cards.

Each dealer card:

Dealer name

City/state

Distance

Authorized Dealer designation

Contact action

Directions action

Use synthetic dealer information in Phase 0.

---

# 18. BECOME A DEALER

Build a polished multi-step dealer application.

Fields:

Company name

Website

Address

Number of locations

Primary contact

Email

Phone

Current product categories

Service capability

Annual sales range

Territory

Comments

Submission must create a dealer application record inside AFI Intel.

This cross-application workflow is mandatory.

---

# 19. WEBSITE TO AFI INTEL CONNECTION

When a prospective dealer submits an application:

Website
→ API
→ dealer_applications
→ AFI Intel notification
→ Dealer Pipeline

AFI internal users must be able to review the application.

Available actions:

Approve

Reject

Request Information

Upon approval:

Create dealer organization.

Create primary dealer contact.

Change application status to APPROVED.

Create activity log entry.

---

# 20. AFI INTEL

AFI Intel is the operational centerpiece.

Primary navigation:

Command Center

Orders

Inventory

Purchasing

Products

Vendors

Dealers

Shipping

Accounting

Documents

Reports

AFI Intelligence

Administration

---

# 21. INTERNAL DASHBOARD

Dashboard must immediately feel operational.

Required KPI cards:

Revenue MTD

Open Orders

Inventory Value

Available Units

Open Purchase Orders

Shipments In Transit

Backorders

Orders Ready to Ship

Values should be derived from demo data when practical rather than entirely hard-coded.

---

# 22. ACTION CENTER

Dashboard contains an Action Center.

Example alerts:

Inventory below safety stock.

Purchase order late.

Vendor confirmation required.

Dealer order ready to ship.

Invoice awaiting approval.

Shipment delayed.

Dealer application awaiting review.

Each alert must link to the corresponding object.

---

# 23. ACTIVITY FEED

Display recent operational events.

Examples:

Order created.

PO approved.

Vendor accepted PO.

Shipment created.

Invoice synchronized.

Dealer approved.

Inventory received.

Payment recorded.

Events should be generated by application actions.

---

# 24. ORDERS

Order list columns:

Order number

Dealer

Order date

Status

Units

Value

Fulfillment status

Payment status

Shipment status

Expected ship date

Actions

Provide:

Search

Filtering

Sorting

Status filters

Pagination or appropriate virtualized behavior

---

# 25. ORDER STATE MACHINE

Supported primary states:

DRAFT

CONFIRMED

ALLOCATED

PICKING

PACKED

READY_TO_SHIP

SHIPPED

DELIVERED

CLOSED

Exception states:

ON_HOLD

BACKORDERED

PARTIALLY_SHIPPED

CANCELLED

RETURNED

Transitions must be validated.

Do not allow arbitrary impossible status changes.

---

# 26. ORDER DETAIL

Display:

Order number

Dealer

Billing address

Shipping address

Order lines

Quantity

SKU

Unit price

Dealer price

Order total

Allocation

Shipment

Invoice

Payment

Activity timeline

Internal notes

Documents

---

# 27. ORDER TIMELINE

Every major order action creates an order event.

Example:

Order received

Credit approved

Inventory allocated

Pick started

Packed

Shipment created

Shipped

Delivered

Payment received

Timeline should show:

Event

Timestamp

Actor

Optional notes

---

# 28. PRODUCTS

Internal product management must support:

Product

Variant

SKU

Family

Status

Description

Specifications

Dealer price

Internal cost placeholder

Weight

Dimensions

Documents

Accessories

Inventory

Serial tracking requirement

---

# 29. INVENTORY MODEL

Do NOT represent inventory with one quantity field.

Required inventory states:

On Hand

Available

Allocated

Reserved

Incoming

In Transit

Damaged

Quarantine

Backordered

Safety Stock

Use calculated fields where appropriate rather than duplicating quantities unnecessarily.

---

# 30. INVENTORY LOCATIONS

Support:

Warehouse

Vendor

In Transit

Returns

Quarantine

Demo must include at least one U.S. warehouse.

Architecture must support multiple warehouses.

---

# 31. INVENTORY MOVEMENT LEDGER

Every inventory change should create an inventory movement.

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

Each movement records:

Product/SKU

Quantity

From location

To location

Reference type

Reference ID

Actor

Timestamp

Reason

Inventory should be auditable.

---

# 32. SERIAL NUMBERS

Architecture must support serial-number tracking.

product_serials fields should include:

serial_number

product_id

variant_id

status

warehouse_id

order_id

dealer_id

shipment_id

warranty_start

warranty_end

created_at

updated_at

Possible statuses:

AVAILABLE

ALLOCATED

SHIPPED

SOLD

RETURNED

SERVICE

RETIRED

Phase 0 UI may implement a simplified version.

The database architecture must support it.

---

# 33. PURCHASING

Purchase order list:

PO number

Vendor

Created

Expected date

Status

Units

Value

Shipment status

Invoice status

---

# 34. PURCHASE ORDER STATE MACHINE

DRAFT

PENDING_APPROVAL

ISSUED

VENDOR_RECEIVED

VENDOR_ACCEPTED

IN_PRODUCTION

READY_TO_SHIP

PARTIALLY_SHIPPED

SHIPPED

PARTIALLY_RECEIVED

RECEIVED

INVOICE_MATCHED

CLOSED

Exceptions:

VENDOR_REJECTED

CHANGE_REQUESTED

CANCELLED

DELAYED

---

# 35. PURCHASE ORDER DETAIL

Display:

PO

Vendor

Products

Quantities

Costs

Expected production date

Expected ship date

Expected delivery date

Vendor confirmation

Shipments

Invoices

Documents

Activity

Internal notes

---

# 36. VENDORS

Vendor record:

Company

Vendor number

Status

Contacts

Products supplied

Lead time

Payment terms

Country

Documents

Open POs

Shipment history

Invoices

Performance

---

# 37. VENDOR PORTAL

Vendor users must only access information belonging to their vendor organization.

Vendor navigation:

Dashboard

Purchase Orders

Inventory

Shipments

Invoices

Documents

Messages

Performance

---

# 38. VENDOR DASHBOARD

Display:

Open POs

Awaiting Confirmation

Units In Production

Ready to Ship

In Transit

Outstanding Invoice Value

Vendor Score

Recent activity

Required actions

---

# 39. VENDOR PO WORKFLOW

Vendor opens assigned PO.

Actions:

Accept

Request Change

Reject

Confirm quantity

Set production date

Set expected ship date

Add notes

Acceptance must update the internal AFI PO.

Generate corresponding PO event.

---

# 40. VENDOR INVENTORY

Vendor may report:

SKU

Available quantity

Production quantity

Estimated completion date

MOQ

Lead time

Status

Vendor inventory must be distinct from AFI warehouse inventory.

Do not combine the quantities.

---

# 41. ADVANCED SHIPPING NOTICE

Vendor can create an ASN.

ASN fields:

ASN number

Vendor

PO

Ship date

Estimated arrival

Carrier

Service

Tracking or BOL

Packages

Pallet count

Weight

Items

Quantities

Serial numbers where applicable

Documents

Notes

Submitting ASN should:

Create ASN.

Update relevant PO status.

Create incoming inventory visibility.

Create shipment.

Create activity events.

Notify AFI operations.

---

# 42. SHIPMENT MANAGEMENT

Shipment object must support:

Inbound shipment

Outbound shipment

Transfer shipment

Return shipment

Fields:

Shipment number

Direction

Carrier

Service

Tracking number

BOL

Origin

Destination

Ship date

ETA

Delivery date

Status

Packages

Items

Weight

Documents

Tracking events

---

# 43. SHIPMENT STATES

DRAFT

READY

LABEL_CREATED

PICKED_UP

IN_TRANSIT

EXCEPTION

OUT_FOR_DELIVERY

DELIVERED

CANCELLED

---

# 44. TRACKING TIMELINE

Display:

Timestamp

Location

Status

Description

Example demo:

Picked Up

Origin Facility

Regional Hub

In Transit

Destination Facility

Out for Delivery

Delivered

---

# 45. SHIPPING PROVIDER ARCHITECTURE

Do not embed FedEx or UPS logic directly into UI components.

Create provider interface.

Example conceptual interface:

ShippingProvider

rateShipment()

validateShipment()

createShipment()

cancelShipment()

trackShipment()

getLabel()

getProofOfDelivery()

Implement:

MockShippingProvider

Future:

FedExShippingProvider

UPSShippingProvider

Potential future:

LTLProvider

The demo must use MockShippingProvider.

---

# 46. DEALERS

Dealer record:

Dealer number

Company

Status

Locations

Contacts

Territory

Pricing tier

Credit status placeholder

Orders

Shipments

Applications

Documents

Support activity

---

# 47. DEALER PORTAL ARCHITECTURE

Dealer portal is architecturally required but does not need full Phase 0 implementation.

Future dealer capabilities:

Dealer-specific pricing

Place orders

Check inventory

Order history

Shipment tracking

Invoices

Product documents

Warranty

Service cases

Training

Marketing materials

Account management

Do not couple internal portal logic to prevent dealer portal implementation later.

---

# 48. ACCOUNTING ARCHITECTURE

AFI Intel is the operational source of truth.

QuickBooks Online is the financial/accounting source of truth.

AFI Intel owns:

Products operational data

Inventory

Orders

Purchase orders

Shipments

Vendor operational data

Dealer operational data

Serial numbers

Operational workflow

QuickBooks owns:

Accounting

General ledger

Financial invoices

Bills

Payments

Financial reporting

Taxes

Accounting classifications

---

# 49. QUICKBOOKS PROVIDER

Use adapter architecture.

AccountingProvider interface.

Required conceptual operations:

connect()

disconnect()

syncCustomer()

syncVendor()

syncItem()

createInvoice()

getInvoice()

createBill()

getBill()

getPayment()

syncPayments()

healthCheck()

Implement for Phase 0:

MockQuickBooksProvider

Future:

QuickBooksOnlineProvider

Do NOT use live Intuit credentials during Phase 0 unless explicitly authorized later.

---

# 50. ACCOUNTING MAPPINGS

Create integration_mappings.

Example:

AFI entity:
dealer

AFI ID:
uuid

External system:
quickbooks

External type:
Customer

External ID:
1234

Store mappings rather than using QuickBooks IDs as AFI primary keys.

---

# 51. QUICKBOOKS SYNC DESIGN

Future production flow:

AFI Order
→ Validate Dealer Mapping
→ Validate Item Mappings
→ Create QBO Invoice
→ Receive QBO ID
→ Store Mapping
→ Log Sync Event

Vendor bill:

Vendor Invoice
→ Internal Approval
→ Validate Vendor Mapping
→ Create QBO Bill
→ Store Mapping
→ Log Sync

Payment:

QuickBooks Payment
→ Webhook
→ Queue
→ Sync Worker
→ AFI Invoice Status Update

---

# 52. QUICKBOOKS RELIABILITY

Production architecture must support:

OAuth 2.0

Secure refresh-token storage

realm/company ID mapping

Webhook verification

Fast webhook acknowledgement

Asynchronous event processing

Idempotency

Retry logic

Dead-letter/error state

Sync history

Manual retry

CDC reconciliation

Scheduled reconciliation

Out-of-order event handling

No production implementation is required for Phase 0.

Architecture and provider contracts are required.

---

# 53. INTEGRATION CENTER

Create AFI Intel page:

Administration → Integrations

Cards:

QuickBooks Online

FedEx

UPS

Email

Each card displays:

Status

Connection

Last sync

Health

Records synchronized

Recent events

Errors

Actions

In demo mode, display realistic simulated connection health.

Example:

QuickBooks Online

CONNECTED

Company:
AFI Mobility USA

Last Sync:
2 minutes ago

Customers:
248

Invoices:
1,426

Vendors:
98

Errors:
0

Must clearly derive from demo fixtures.

---

# 54. DOCUMENT MANAGEMENT

Documents may be associated with:

Product

Vendor

Dealer

Order

Purchase Order

Shipment

Invoice

ASN

Support case

Document metadata:

Name

Type

Entity

Entity ID

Storage path

Uploaded by

Uploaded at

Visibility

Visibility:

INTERNAL

VENDOR

DEALER

PUBLIC

Do not expose internal documents to vendor/dealer users.

---

# 55. NOTIFICATIONS

Support in-app notifications.

Notification types:

Dealer application

PO response

Inventory warning

Shipment exception

Invoice submitted

Invoice approval required

Integration error

Vendor delay

Order ready

System alert

Notification must link to relevant entity.

---

# 56. AFI INTELLIGENCE

AFI Intelligence is not a generic chatbot.

It is an operational intelligence layer.

Primary components:

Morning Brief

Risk Alerts

Inventory Alerts

Shipping Exceptions

Vendor Performance Insights

Order Exceptions

Recommended Actions

---

# 57. INTELLIGENCE ALERT MODEL

intelligence_alerts:

id

organization_id

type

severity

title

description

recommendation

entity_type

entity_id

status

created_at

resolved_at

metadata

Severity:

INFO

LOW

MEDIUM

HIGH

CRITICAL

Status:

OPEN

ACKNOWLEDGED

RESOLVED

DISMISSED

---

# 58. DEMO INTELLIGENCE RULES

Phase 0 does not require an external LLM.

Generate deterministic intelligence from demo data.

Examples:

If available inventory < safety stock:
Generate inventory warning.

If PO expected date < current date and not received:
Generate delayed PO alert.

If shipment ETA exceeded:
Generate shipping exception.

If vendor on-time performance declines:
Generate vendor performance warning.

If dealer application remains pending:
Generate review alert.

This creates a believable intelligence layer without unreliable generated business decisions.

---

# 59. FUTURE AI ARCHITECTURE

Design intelligence package so a future AI reasoning service can consume normalized operational context.

Potential future use:

Natural-language operations search

Inventory forecasting

Vendor risk detection

Order prioritization

Shipment exception analysis

Executive summaries

Recommended purchase quantities

Anomaly detection

Do not make Phase 0 dependent on an LLM.

---

# 60. REPORTING

Phase 0 reports:

Revenue Trend

Order Volume

Inventory by Product

Inventory Status

Vendor Performance

Shipment Performance

Dealer Sales

Purchase Order Status

Dashboard charts should use demo data.

---

# 61. RBAC

Required roles:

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

# 62. PERMISSION MODEL

Do not rely exclusively on role-name conditionals.

Create permissions.

Examples:

orders.read

orders.create

orders.update

orders.cancel

inventory.read

inventory.adjust

po.read

po.create

po.approve

vendors.read

vendors.manage

dealers.read

dealers.manage

shipments.read

shipments.create

accounting.read

accounting.sync

admin.users

admin.integrations

Use role-to-permission mappings.

---

# 63. MULTI-TENANT DATA ISOLATION

Every appropriate business record must include organization ownership.

Core concepts:

organization_id

vendor_id

dealer_id

AFI internal users access AFI organization data according to permissions.

Vendor users access only records explicitly associated with their vendor.

Dealer users access only records explicitly associated with their dealer.

Vendor isolation MUST exist at database/server level.

Hiding UI elements is not security.

---

# 64. ROW LEVEL SECURITY

Enable RLS on all exposed business tables.

Vendor policies must prevent access to another vendor's:

POs

Shipments

Invoices

Documents

Messages

Inventory reports

Dealer policies must provide equivalent isolation.

Service-role credentials must never appear in browser code.

Authorization-related columns must be indexed appropriately.

---

# 65. AUDIT LOG

Critical business actions create immutable audit events.

audit_logs:

id

organization_id

actor_user_id

action

entity_type

entity_id

before_data

after_data

ip_address when appropriate

created_at

Examples:

PO approved.

Inventory adjusted.

Vendor changed ship date.

Invoice approved.

User role changed.

Integration reconnected.

---

# 66. DATABASE DOMAIN MODEL

Required primary entities:

organizations

users

profiles

roles

permissions

role_permissions

user_roles

vendors

vendor_users

vendor_contacts

vendor_documents

dealers

dealer_users

dealer_locations

dealer_applications

dealer_pricing

products

product_variants

product_accessories

product_documents

product_serials

warehouses

inventory_balances

inventory_movements

inventory_reservations

orders

order_items

order_events

purchase_orders

purchase_order_items

purchase_order_events

shipments

shipment_items

shipment_packages

shipment_events

tracking_events

asns

asn_items

invoices

invoice_items

payments

vendor_bills

documents

messages

notifications

integration_connections

integration_mappings

integration_events

sync_jobs

sync_errors

activity_logs

audit_logs

intelligence_alerts

---

# 67. ID STRATEGY

Use UUID primary keys internally.

Human-readable business numbers separately.

Examples:

AFI-10842

PO-10428

ASN-20341

SHP-10849

INV-20482

Do not use sequential human-readable numbers as database primary keys.

---

# 68. TIMESTAMPS

Business entities should generally contain:

created_at

updated_at

created_by

updated_by where appropriate

Use timezone-aware timestamps.

Store canonical timestamps in UTC.

Render according to user timezone.

---

# 69. MONEY

Never use floating point for currency.

Use:

integer minor units

or

PostgreSQL NUMERIC with explicit precision.

Every financial record should include currency.

Example:

currency = USD

---

# 70. SOFT DELETION

Operational records should generally not be hard deleted.

Use:

status

archived_at

deleted_at where appropriate

Auditability is more important than physical deletion for operational records.

---

# 71. API DESIGN

Do not allow React components to contain complex business logic.

Use domain services/actions.

Examples:

createOrder()

allocateInventory()

approvePurchaseOrder()

vendorAcceptPurchaseOrder()

createASN()

receiveShipment()

approveDealerApplication()

syncInvoice()

Business rules belong in server/domain layers.

---

# 72. VALIDATION

Use shared schema validation.

Validate:

API input

Forms

Server actions

Integration payloads

Environment configuration

Do not trust client-side validation alone.

---

# 73. IDEMPOTENCY

Operations that could duplicate records must support idempotency.

Especially:

Order creation

Shipment creation

ASN submission

Accounting synchronization

Webhook processing

Integration retries

---

# 74. ERROR HANDLING

User-facing errors must be understandable.

Do not expose raw stack traces.

Integration errors should record:

Provider

Operation

Entity

Error code

Error message

Retryability

Timestamp

Attempt count

Payload reference where safe

---

# 75. UI DESIGN SYSTEM

AFI Mobility:

Premium

Editorial

Spacious

Product-first

Engineering-oriented

Minimal

High-quality photography

AFI Intel:

Clean

Dense

Operational

Fast

Professional

Data-focused

The products should clearly belong to the same brand family.

---

# 76. COLOR SYSTEM

Create design tokens rather than hard-coded colors.

Suggested direction:

AFI Navy

AFI Blue

Electric Intelligence Accent

Charcoal

Warm White

Neutral Gray Scale

Success Green

Warning Amber

Critical Red

Final colors should remain configurable.

---

# 77. TYPOGRAPHY

Use a modern professional sans-serif.

Typography hierarchy must be consistent.

Website may use larger editorial typography.

AFI Intel should prioritize information density and legibility.

---

# 78. RESPONSIVE DESIGN

AFI Mobility:

Fully responsive.

Mobile-first compatibility.

AFI Intel:

Desktop-first operational interface.

Must remain usable on tablet.

Mobile should support essential viewing/actions but does not need to replicate every dense desktop workflow in Phase 0.

---

# 79. ACCESSIBILITY

Target WCAG 2.2 AA where practical.

Requirements:

Keyboard navigation

Visible focus states

Semantic markup

Accessible forms

Labels

Color contrast

Screen-reader-friendly controls

No information conveyed only through color

---

# 80. PERFORMANCE

Avoid unnecessarily heavy client-side rendering.

Use server rendering where appropriate.

Optimize images.

Lazy load heavy visualization components.

Avoid unnecessary API waterfalls.

Dashboard should feel immediate using skeleton loading and parallel data fetching.

---

# 81. SEARCH

Global AFI Intel search should eventually support:

Order number

PO

Dealer

Vendor

SKU

Shipment

Tracking number

Invoice

Serial number

Phase 0 should implement enough search behavior to demonstrate the concept.

---

# 82. COMMAND PALETTE

Recommended feature.

Keyboard shortcut opens command palette.

Search:

Orders

POs

Products

Dealers

Vendors

Shipments

Commands:

Create Order

Create PO

Add Vendor

Search Inventory

This is optional but highly desirable for the demonstration.

---

# 83. DEMO SEED DATA

Generate realistic synthetic dataset.

Minimum target:

Products: 20+

Variants: 40+

Dealers: 25+

Dealer applications: 8+

Vendors: 8+

Orders: 150+

Purchase orders: 30+

Shipments: 75+

Invoices: 100+

Inventory movements: 500+

Tracking events: 300+

Notifications: 20+

Intelligence alerts: 15+

Use deterministic seed generation where possible.

---

# 84. DEMO DATA QUALITY

Demo data must be internally consistent.

Example:

If order has six units:

Order items should total six.

Inventory allocations should correspond.

Shipment quantities must not exceed allocated quantities.

Financial totals should reconcile.

PO shipment quantities must match incoming inventory.

Dashboard totals should be calculated from seeded records.

Do not populate screens with unrelated random numbers.

---

# 85. DEMO PERSONAS

Create demo accounts.

### Executive

John Demo

Role:
EXECUTIVE

### Operations

Sarah Mitchell

Role:
OPERATIONS

### Purchasing

Michael Chen

Role:
PURCHASING

### Warehouse

David Brooks

Role:
WAREHOUSE

### Accounting

Lisa Carter

Role:
ACCOUNTING

### Vendor

Vendor Demo User

Role:
VENDOR_ADMIN

### Dealer

Dealer Demo User

Role:
DEALER_ADMIN

Use obviously synthetic email domains.

---

# 86. ROLE SWITCHER

For demonstration only, SUPER_ADMIN should have a Demo Persona Switcher.

Options:

Executive

Operations

Purchasing

Warehouse

Accounting

Vendor

Dealer

This allows presentation of the entire lifecycle without signing in repeatedly.

Display:

**Viewing as Vendor**

when impersonation/demo switching is active.

Do not build insecure production impersonation from this feature.

Demo switching must be disabled in production mode unless a separate secure implementation is created.

---

# 87. PRIMARY DEMO STORY

The software must support the following presentation workflow.

### STEP 1

Open AFI Mobility homepage.

Show premium U.S. brand.

---

### STEP 2

Navigate products.

Open S Series.

Open product detail.

Show specifications and dealer CTA.

---

### STEP 3

Navigate Become a Dealer.

Submit synthetic company:

Atlanta Mobility Solutions.

---

### STEP 4

Open AFI Intel as Executive.

Show notification:

New Dealer Application.

---

### STEP 5

Open application.

Approve.

Dealer becomes active.

---

### STEP 6

Create or open dealer order.

Order:

4 C-series units.

2 S-series units.

Confirm order.

---

### STEP 7

System allocates available inventory.

Inventory alert appears for affected product.

---

### STEP 8

AFI Intelligence recommends reviewing replenishment.

Open Purchasing.

Create draft PO.

---

### STEP 9

Approve PO.

PO becomes ISSUED.

---

### STEP 10

Switch to Vendor persona.

Vendor sees new PO.

Open PO.

Accept PO.

Set production and ship date.

---

### STEP 11

Vendor creates ASN.

Select PO items.

Enter shipment.

Upload simulated packing list.

Submit ASN.

---

### STEP 12

Switch to AFI Operations.

Shipment now appears as inbound.

Inventory displays incoming quantity.

---

### STEP 13

Open dealer order.

Create outbound shipment.

Mock carrier generates tracking number.

Order becomes SHIPPED.

---

### STEP 14

Open Accounting.

Order invoice displays:

QuickBooks Sync: SUCCESS

Open Integration Center.

Show healthy QuickBooks connection.

---

### STEP 15

Return to Executive Dashboard.

Metrics and activities reflect actions.

Open AFI Intelligence.

Display updated operational brief.

This complete workflow is the highest-priority acceptance test for Phase 0.

---

# 88. WEBSITE SEO ARCHITECTURE

Website routes should be semantic.

Examples:

/

/mobility-scooters

/mobility-scooters/s-series

/mobility-scooters/c-series

/mobility-scooters/se-series

/mobility-scooters/[product-slug]

/dealers

/become-a-dealer

/resources

/manuals

/support

/company

/contact

Use metadata.

Canonical URLs.

OpenGraph metadata.

Structured data where appropriate.

Generate sitemap.

Generate robots configuration.

Noindex AFI Intel.

---

# 89. ANALYTICS ARCHITECTURE

Prepare event abstraction.

Events:

product_viewed

dealer_search

dealer_application_started

dealer_application_submitted

resource_downloaded

contact_submitted

Do not tightly couple application components to one analytics vendor.

---

# 90. SECURITY REQUIREMENTS

Mandatory:

RLS

RBAC

Server-side authorization

Secure cookies

CSRF protection where relevant

Input validation

No service credentials in browser

No secrets committed to repository

Secure OAuth state validation

Rate limiting for public forms

File upload restrictions

Audit logging

Environment separation

Production/demo separation

---

# 91. FILE SECURITY

Uploads must validate:

Allowed MIME type

Maximum size

Entity authorization

Storage location

Visibility

Never trust file extension alone.

Private vendor/accounting documents must use private storage with signed access URLs or equivalent.

---

# 92. TESTING

Required:

Unit tests for critical business logic.

Integration tests for workflows.

RLS/security tests.

State transition tests.

Inventory calculation tests.

Role permission tests.

End-to-end test for primary demo story.

---

# 93. CRITICAL SECURITY TEST

Create:

Vendor A

Vendor B

Authenticate as Vendor A.

Attempt to retrieve:

Vendor B PO

Vendor B invoice

Vendor B shipment

Vendor B document

Every request must fail.

This is a release-blocking test.

---

# 94. INVENTORY TEST

Starting:

10 available.

Order allocates 4.

Expected:

On Hand = 10

Allocated = 4

Available = 6

Ship 4.

Expected:

On Hand = 6

Allocated = 0

Available = 6

Inventory ledger must contain corresponding movements.

---

# 95. PURCHASE ORDER TEST

Create PO.

Issue.

Vendor accepts.

Vendor creates ASN.

Shipment created.

Receive shipment.

Inventory increases.

PO status progresses correctly.

Events exist for each transition.

---

# 96. INTEGRATION TEST

Mock QuickBooks invoice creation.

Request should produce:

Successful mock provider response.

External ID.

Integration mapping.

Integration event.

Invoice sync status SUCCESS.

Retrying same idempotent request must not create duplicate external invoice.

---

# 97. OBSERVABILITY

Prepare architecture for:

Structured logging

Error monitoring

Request IDs

Integration event logging

Background job logging

Audit logging

Production monitoring vendor may be selected later.

---

# 98. DEPLOYMENT

Phase 0 deployments:

Website demo.

AFI Intel demo.

Use Spark-controlled infrastructure.

Suggested structure:

Public demo URL for AFI Mobility.

Protected demo URL for AFI Intel.

Do not require final AFI production DNS migration.

---

# 99. DEMO ACCESS

AFI Intel demo should require authentication.

Optionally provide presentation-friendly demo login.

Do not expose admin operations publicly.

---

# 100. INTELLECTUAL PROPERTY / IMPLEMENTATION CONSTRAINT

Phase 0 repository remains under Spark-controlled development infrastructure unless contractual terms state otherwise.

Architecture should avoid hard-coding the system so deeply to AFI Mobility that future reuse becomes impossible.

However:

Do NOT visibly present AFI Intel to Affikim as generic white-label software.

The customer experience should feel purpose-built for AFI Mobility.

Internally, maintain reusable architecture.

---

# 101. CONFIGURATION

Brand-specific values should be configuration-driven where reasonable.

Examples:

Organization name

Logo

Colors

Domains

Email sender

Currency

Timezone

Feature flags

Avoid unnecessary hard-coded strings.

---

# 102. FEATURE FLAGS

Support basic feature flags.

Examples:

dealer_portal

quickbooks_live

fedex_live

ups_live

ai_assistant

warranty

b2c

For Phase 0:

b2c = false

quickbooks_live = false

fedex_live = false

ups_live = false

dealer_portal = limited/demo

---

# 103. IMPLEMENTATION PHASES

## Phase A

Foundation

Monorepo

Design tokens

Database

Auth

RBAC

RLS

Demo data

Shared UI

---

## Phase B

AFI Mobility Website

Homepage

Products

Product detail

Dealer locator

Dealer application

Resources

Support

---

## Phase C

AFI Intel Core

Dashboard

Orders

Products

Inventory

Dealers

Activity

Notifications

---

## Phase D

Procurement

Vendors

Purchase orders

Vendor portal

ASN

---

## Phase E

Shipping

Shipments

Tracking

Mock carrier provider

---

## Phase F

Accounting

Accounting dashboard

Integration Center

Mock QuickBooks provider

Sync events

---

## Phase G

Intelligence

Action Center

Operational alerts

Morning Brief

Recommendations

---

## Phase H

Demo Polish

Animations

Responsive improvements

Seed consistency

Demo persona switching

End-to-end workflow

Bug fixing

Presentation mode

---

# 104. CODE QUALITY REQUIREMENTS

Use strict TypeScript.

Avoid `any` unless justified.

Avoid giant components.

Avoid duplicated business logic.

Avoid duplicated domain types.

Separate:

UI

Domain

Data

Integrations

Authorization

Validation

Do not perform major refactors without tests.

---

# 105. CODEX OPERATING INSTRUCTIONS

Codex must treat this PRD as the product authority.

When implementation ambiguity exists:

1. Prefer the simplest architecture satisfying this PRD.
2. Preserve future extensibility.
3. Do not invent major business requirements.
4. Document assumptions.
5. Do not connect production services.
6. Do not weaken authorization to simplify implementation.
7. Do not substitute fake UI-only functionality where this PRD explicitly requires a functioning workflow.
8. Demo integrations may be mocked.
9. Core workflows must persist state.
10. Dashboard data should derive from persisted demo data wherever practical.

---

# 106. CODEX MUST NOT

Do not:

Turn the website into B2C ecommerce.

Add checkout.

Add Stripe.

Use real QuickBooks credentials.

Use real FedEx credentials.

Use real UPS credentials.

Disable RLS.

Put service-role keys in frontend.

Use vendor ID passed from browser as authorization proof.

Hard-code dashboard metrics when they can reasonably be calculated.

Create disconnected mock pages with no shared state.

Invent AFI financial information and represent it as factual.

Scrape copyrighted product imagery into production assets without confirming rights.

Delete audit history.

Allow impossible workflow state transitions.

Expose AFI Intel to search engines.

---

# 107. DEFINITION OF FUNCTIONAL DEMO

A feature is not considered complete merely because its page renders.

For Phase 0, key workflows must persist.

Example:

Submitting dealer application must actually create a database record.

Approving it must change its status.

Issuing PO must make it visible to vendor.

Vendor acceptance must update internal view.

ASN must create incoming shipment.

Shipment must affect appropriate workflow status.

Mock QuickBooks sync must create integration event/mapping.

Dashboard activity should reflect these actions.

This is a live product demonstration, not a collection of static Figma screens.

---

# 108. DEFINITION OF DONE

Phase 0 is complete when:

AFI Mobility website is polished enough for executive presentation.

AFI Intel looks and behaves like production-grade SaaS software.

Primary demo story works end-to-end.

Internal and vendor experiences are clearly separated.

Dealer application flows from website into AFI Intel.

Order and inventory workflows persist.

PO and vendor workflows persist.

ASN and shipment workflows persist.

Mock accounting synchronization works.

AFI Intelligence generates operational insights.

Demo data is internally coherent.

No production external credentials are required.

RLS prevents vendor cross-access.

No critical console errors.

No broken demo routes.

No dead buttons in primary presentation workflow.

Primary desktop experience is presentation-ready.

---

# 109. FINAL PRODUCT PRINCIPLE

AFI Mobility is not merely a new website.

AFI Intel is not merely a vendor portal.

Together they represent a connected digital infrastructure for AFI Mobility's U.S. operation.

The public website establishes the brand.

The dealer system expands distribution.

The operational platform manages execution.

The vendor portal connects supply.

The inventory system creates visibility.

The shipping layer connects fulfillment.

QuickBooks connects finance.

AFI Intelligence turns operational information into action.

Every architectural decision should reinforce that connected-system vision.

---

# 110. BUILD PRIORITY

When time or complexity requires prioritization, use this order:

1. Presentation quality
2. Primary demo workflow
3. Data consistency
4. Security/isolation
5. Internal operations
6. Vendor workflow
7. AFI Mobility integration
8. Integration simulation
9. Intelligence
10. Secondary functionality

Do not sacrifice the primary demo experience to implement low-priority breadth.

The finished Phase 0 system should demonstrate depth in the workflows that matter rather than superficial coverage of every theoretical feature.

END OF MASTER PRD