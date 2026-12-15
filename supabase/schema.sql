-- SC Lanches database schema
-- Run in Supabase SQL Editor. Enable RLS before using production data.
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text,
 phone text,
 created_at timestamptz not null default now()
);
create table if not exists public.addresses (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 label text,
 address_line text not null,
 created_at timestamptz not null default now()
);
create table if not exists public.categories (
 id bigint generated always as identity primary key,
 name text not null unique,
 active boolean not null default true
);
create table if not exists public.products (
 id bigint generated always as identity primary key,
 category_id bigint references public.categories(id),
 name text not null,
 description text,
 image_url text,
 price_cents integer not null check (price_cents >= 0),
 active boolean not null default true,
 created_at timestamptz not null default now()
);
create table if not exists public.orders (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id),
 address_id uuid references public.addresses(id),
 status text not null default 'pending' check (status in ('pending','confirmed','preparing','out_for_delivery','delivered','cancelled')),
 subtotal_cents integer not null,
 delivery_cents integer not null default 0,
 total_cents integer not null,
 payment_method text not null check (payment_method in ('pix','card','cash')),
 payment_status text not null default 'pending' check (payment_status in ('pending','paid','failed','refunded')),
 provider_reference text,
 created_at timestamptz not null default now()
);
create table if not exists public.order_items (
 id bigint generated always as identity primary key,
 order_id uuid not null references public.orders(id) on delete cascade,
 product_id bigint references public.products(id),
 product_name text not null,
 unit_price_cents integer not null,
 quantity integer not null check (quantity > 0)
);
alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.products enable row level security;
alter table public.categories enable row level security;
create policy "Users read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users manage own addresses" on public.addresses for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Anyone reads active products" on public.products for select using (active = true);
create policy "Anyone reads active categories" on public.categories for select using (active = true);
create policy "Users read own orders" on public.orders for select using (auth.uid() = user_id);
create policy "Users create own orders" on public.orders for insert with check (auth.uid() = user_id);
create policy "Users read items from own orders" on public.order_items for select using (exists(select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
-- Never expose service-role keys in the browser. Payment confirmation must be performed by a server-side webhook.
