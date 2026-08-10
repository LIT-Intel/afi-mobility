create extension if not exists pgcrypto;

create table if not exists public.vendors (
  id uuid primary key default gen_random_uuid(),
  vendor_number text not null unique,
  name text not null,
  country text not null,
  status text not null check (status in ('PREFERRED','ACTIVE','REVIEW','INACTIVE')),
  products_supplied text not null,
  lead_time_days integer not null check (lead_time_days >= 0),
  on_time_score numeric(5,2) not null check (on_time_score between 0 and 100),
  quality_score numeric(5,2) not null check (quality_score between 0 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.app_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  role text not null check (role in ('SUPER_ADMIN','EXECUTIVE','OPERATIONS','PURCHASING','WAREHOUSE','ACCOUNTING','VENDOR_ADMIN','DEALER_ADMIN')),
  vendor_id uuid references public.vendors(id),
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  model text not null,
  family text not null check (family in ('S_SERIES','C_SERIES','SE_SERIES','ACCESSORIES')),
  status text not null default 'ACTIVE' check (status in ('ACTIVE','DRAFT','DISCONTINUED')),
  serial_tracking_required boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inventory_balances (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id),
  location_code text not null,
  on_hand integer not null default 0 check (on_hand >= 0),
  allocated integer not null default 0 check (allocated >= 0),
  incoming integer not null default 0 check (incoming >= 0),
  damaged integer not null default 0 check (damaged >= 0),
  quarantine integer not null default 0 check (quarantine >= 0),
  safety_stock integer not null default 0 check (safety_stock >= 0),
  updated_at timestamptz not null default now(),
  unique(product_id, location_code)
);

create table if not exists public.dealer_applications (
  id uuid primary key default gen_random_uuid(),
  application_number text not null unique,
  company_name text not null,
  contact_name text not null,
  email text not null,
  phone text,
  territory text not null,
  location_count integer not null default 1 check (location_count > 0),
  service_capability text,
  status text not null default 'NEW' check (status in ('NEW','REVIEW','APPROVED','REJECTED','INFO_REQUESTED')),
  source text not null default 'website' check (source in ('website','internal')),
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.dealer_orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  dealer_name text not null,
  status text not null check (status in ('DRAFT','CONFIRMED','ALLOCATED','PICKING','PACKED','READY_TO_SHIP','SHIPPED','DELIVERED','CLOSED','ON_HOLD','BACKORDERED','PARTIALLY_SHIPPED','CANCELLED','RETURNED')),
  units integer not null check (units > 0),
  order_value_cents bigint not null check (order_value_cents >= 0),
  payment_status text not null check (payment_status in ('PAID','TERMS','PENDING','OVERDUE')),
  expected_ship_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.purchase_orders (
  id uuid primary key default gen_random_uuid(),
  po_number text not null unique,
  vendor_id uuid not null references public.vendors(id),
  status text not null check (status in ('DRAFT','PENDING_APPROVAL','ISSUED','VENDOR_RECEIVED','VENDOR_ACCEPTED','IN_PRODUCTION','READY_TO_SHIP','PARTIALLY_SHIPPED','SHIPPED','PARTIALLY_RECEIVED','RECEIVED','INVOICE_MATCHED','CLOSED','VENDOR_REJECTED','CHANGE_REQUESTED','CANCELLED','DELAYED')),
  units integer not null check (units > 0),
  value_cents bigint not null check (value_cents >= 0),
  expected_date date,
  vendor_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.shipments (
  id uuid primary key default gen_random_uuid(),
  shipment_number text not null unique,
  shipment_type text not null check (shipment_type in ('INBOUND','OUTBOUND')),
  vendor_id uuid references public.vendors(id),
  partner_name text not null,
  status text not null check (status in ('PLANNED','BOOKED','IN_TRANSIT','CUSTOMS','DELIVERED','DELAYED','CANCELLED')),
  units integer not null check (units > 0),
  estimated_arrival date,
  tracking_number text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.activity_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  message text not null,
  detail text,
  reference_type text,
  reference_id uuid,
  actor_user_id uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create index if not exists inventory_balances_product_idx on public.inventory_balances(product_id);
create index if not exists purchase_orders_vendor_idx on public.purchase_orders(vendor_id);
create index if not exists purchase_orders_status_idx on public.purchase_orders(status);
create index if not exists dealer_orders_status_idx on public.dealer_orders(status);
create index if not exists shipments_vendor_idx on public.shipments(vendor_id);
create index if not exists dealer_applications_status_idx on public.dealer_applications(status);

alter table public.vendors enable row level security;
alter table public.app_users enable row level security;
alter table public.products enable row level security;
alter table public.inventory_balances enable row level security;
alter table public.dealer_applications enable row level security;
alter table public.dealer_orders enable row level security;
alter table public.purchase_orders enable row level security;
alter table public.shipments enable row level security;
alter table public.activity_events enable row level security;

grant insert on public.dealer_applications to anon;
grant select, insert, update on public.dealer_applications to authenticated;
grant select on public.app_users to authenticated;
grant select, insert, update on public.vendors, public.products, public.inventory_balances, public.dealer_orders, public.purchase_orders, public.shipments, public.activity_events to authenticated;

create policy "public may submit dealer applications"
on public.dealer_applications for insert
to anon
with check (status = 'NEW' and source = 'website');

create policy "users may read their own access profile"
on public.app_users for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "internal users may read dealer applications"
on public.dealer_applications for select
to authenticated
using (exists (select 1 from public.app_users au where au.user_id = (select auth.uid()) and au.role in ('SUPER_ADMIN','EXECUTIVE','OPERATIONS')));

create policy "internal users may update dealer applications"
on public.dealer_applications for update
to authenticated
using (exists (select 1 from public.app_users au where au.user_id = (select auth.uid()) and au.role in ('SUPER_ADMIN','OPERATIONS')))
with check (exists (select 1 from public.app_users au where au.user_id = (select auth.uid()) and au.role in ('SUPER_ADMIN','OPERATIONS')));

create policy "authorized users may read vendors"
on public.vendors for select
to authenticated
using (exists (select 1 from public.app_users au where au.user_id = (select auth.uid()) and (au.role in ('SUPER_ADMIN','EXECUTIVE','OPERATIONS','PURCHASING','ACCOUNTING') or au.vendor_id = vendors.id)));

create policy "internal users may read products"
on public.products for select
to authenticated
using (exists (select 1 from public.app_users au where au.user_id = (select auth.uid()) and au.role in ('SUPER_ADMIN','EXECUTIVE','OPERATIONS','PURCHASING','WAREHOUSE','ACCOUNTING')));

create policy "internal users may read inventory"
on public.inventory_balances for select
to authenticated
using (exists (select 1 from public.app_users au where au.user_id = (select auth.uid()) and au.role in ('SUPER_ADMIN','EXECUTIVE','OPERATIONS','PURCHASING','WAREHOUSE')));

create policy "internal users may read dealer orders"
on public.dealer_orders for select
to authenticated
using (exists (select 1 from public.app_users au where au.user_id = (select auth.uid()) and au.role in ('SUPER_ADMIN','EXECUTIVE','OPERATIONS','WAREHOUSE','ACCOUNTING')));

create policy "authorized users may read purchase orders"
on public.purchase_orders for select
to authenticated
using (exists (select 1 from public.app_users au where au.user_id = (select auth.uid()) and (au.role in ('SUPER_ADMIN','EXECUTIVE','OPERATIONS','PURCHASING','WAREHOUSE','ACCOUNTING') or au.vendor_id = purchase_orders.vendor_id)));

create policy "authorized users may read shipments"
on public.shipments for select
to authenticated
using (exists (select 1 from public.app_users au where au.user_id = (select auth.uid()) and (au.role in ('SUPER_ADMIN','EXECUTIVE','OPERATIONS','PURCHASING','WAREHOUSE','ACCOUNTING') or au.vendor_id = shipments.vendor_id)));

create policy "internal users may read activity"
on public.activity_events for select
to authenticated
using (exists (select 1 from public.app_users au where au.user_id = (select auth.uid()) and au.role in ('SUPER_ADMIN','EXECUTIVE','OPERATIONS','PURCHASING','WAREHOUSE','ACCOUNTING')));

insert into public.vendors (vendor_number,name,country,status,products_supplied,lead_time_days,on_time_score,quality_score) values
('V-101','Affikim Manufacturing','Israel','PREFERRED','S and C Series assemblies',48,96,99),
('V-102','Jordan Valley Components','Israel','PREFERRED','Drive systems and controllers',32,92,98),
('V-103','Atlas Seating Systems','United States','ACTIVE','Orthopedic seats and armrests',21,89,96),
('V-104','VoltEdge Energy','United States','ACTIVE','Batteries and charging',18,94,97),
('V-105','Northstar Mobility Parts','Canada','REVIEW','Wheels, tires and suspension',24,83,94)
on conflict (vendor_number) do nothing;

insert into public.products (sku,model,family) values
('AFI-S4-STD','Afiscooter S4','S_SERIES'),('AFI-S3-STD','Afiscooter S3','S_SERIES'),('AFI-S3-WIDE','Afiscooter S3 Wide','S_SERIES'),
('AFI-C4-STD','Afiscooter C4','C_SERIES'),('AFI-C3-STD','Afiscooter C3','C_SERIES'),('AFI-SE-STD','Afiscooter SE','SE_SERIES'),('AFI-SOLAR','Afiscooter Solar','S_SERIES')
on conflict (sku) do nothing;

insert into public.inventory_balances (product_id,location_code,on_hand,allocated,incoming,damaged,safety_stock)
select p.id,'ATL-DC',d.on_hand,d.allocated,d.incoming,d.damaged,d.safety_stock
from (values
('AFI-S4-STD',38,16,24,1,18),('AFI-S3-STD',42,11,20,0,16),('AFI-C4-STD',29,19,36,1,14),
('AFI-C3-STD',22,15,30,0,12),('AFI-SE-STD',18,5,12,0,8),('AFI-SOLAR',9,4,8,0,7)
) as d(sku,on_hand,allocated,incoming,damaged,safety_stock)
join public.products p on p.sku = d.sku
on conflict (product_id,location_code) do nothing;

