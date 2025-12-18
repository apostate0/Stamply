-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES (Merchants)
create table public.profiles (
  id uuid references auth.users not null primary key,
  business_name text not null,
  slug text unique, -- For public URL stamply.app/m/slug
  logo_url text,
  custom_text text,
  card_background_color text default '#ffffff',
  card_background_image_url text,
  subscription_tier text default 'starter', -- 'starter', 'growth'
  created_at timestamptz default now()
);

-- Secure RLS for Profiles
alter table public.profiles enable row level security;

-- Public can read profiles (needed for Customers to see business info via slug)
create policy "Public profiles are viewable by everyone"
  on profiles for select
  using ( true );

-- Merchants can update their own profile
create policy "Users can update own profile"
  on profiles for update
  using ( auth.uid() = id );
  
-- Trigger to create profile on signup (handled via frontend or edge function usually, 
-- but for simplicity we assume frontend inserts it or we use a trigger on auth.users)
-- We'll assume the Frontend inserts the profile during Onboarding step 1.
create policy "Users can insert their own profile"
  on profiles for insert
  with check ( auth.uid() = id );


-- 2. REWARD RULES
create table public.reward_rules (
  id uuid default uuid_generate_v4() primary key,
  merchant_id uuid references public.profiles(id) not null,
  stamps_required int default 9, -- Buy 9
  reward_description text default 'Free Item', -- Get 1
  is_active boolean default true,
  created_at timestamptz default now()
);

alter table public.reward_rules enable row level security;

create policy "Merchants view own rules"
  on reward_rules for select
  using ( auth.uid() = merchant_id );

-- Public read access needed for customers to see rules
create policy "Public read rules"
  on reward_rules for select
  using ( true );

create policy "Merchants update own rules"
  on reward_rules for all
  using ( auth.uid() = merchant_id );


-- 3. STAFF PINS
-- Storing simple PINs. For higher security, we should hash them. 
-- But since it's a 4-digit PIN, hashing is vulnerable to rainbow tables anyway unless salted heavily.
-- Given the requirement "Staff will enter this to add a stamp", we need to verify it.
create table public.staff_pins (
  id uuid default uuid_generate_v4() primary key,
  merchant_id uuid references public.profiles(id) not null,
  pin_code text not null, -- Stores the encrypted or plain PIN. Let's assume plain for MVP simplicity or hashed if possible.
  staff_name text default 'Staff',
  created_at timestamptz default now()
);

alter table public.staff_pins enable row level security;

-- Only Merchant can see/edit PINs
create policy "Merchants manage staff pins"
  on staff_pins for all
  using ( auth.uid() = merchant_id );


-- 4. CUSTOMER CARDS
-- Represents a connection between a customer (browser/device) and a merchant
create table public.customer_cards (
  id uuid default uuid_generate_v4() primary key,
  merchant_id uuid references public.profiles(id) not null,
  -- We identify customers by a generated UUID stored on their device. 
  -- We do NOT require auth.users for customers to lower friction ("No app needed")
  customer_device_id text not null, 
  email text, -- For passive recovery/claiming
  stamps_current int default 0,
  stamps_lifetime int default 0, -- Total stamps ever earned
  rewards_redeemed int default 0,
  last_visit_at timestamptz default now(),
  created_at timestamptz default now(),
  unique(merchant_id, customer_device_id)
);

alter table public.customer_cards enable row level security;

-- Merchant can view cards for their business
create policy "Merchants view their customer cards"
  on customer_cards for select
  using ( auth.uid() = merchant_id );

-- Public (Customers) need to view THEIR own card.
-- We can allow select based on device_id? No, relies on client sending correct ID.
-- We'll allow public Select/Insert, but logic is handled via secure functions for Stamps.
create policy "Public view cards"
  on customer_cards for select
  using ( true );

create policy "Public insert cards" -- When a new customer scans QR
  on customer_cards for insert
  with check ( true ); 


-- 5. TRANSACTIONS
create table public.transactions (
  id uuid default uuid_generate_v4() primary key,
  card_id uuid references public.customer_cards(id) not null,
  merchant_id uuid references public.profiles(id) not null,
  type text not null check (type in ('stamp', 'redeem')), 
  staff_pin_used_id uuid references public.staff_pins(id), -- Nullable if we don't link exact pin row
  created_at timestamptz default now()
);

alter table public.transactions enable row level security;

create policy "Merchants view transactions"
  on transactions for select
  using ( auth.uid() = merchant_id );


-- 6. SECURE FUNCTIONS

-- Function to Add Stamp (Verifies PIN)
-- Returns: boolean success or raises error
create or replace function add_stamp(
  p_merchant_id uuid,
  p_customer_device_id text,
  p_pin_attempt text
) returns json
language plpgsql
security definer -- Runs with admin privileges to check PIN
as $$
declare
  v_card_id uuid;
  v_pin_record_id uuid;
  v_stamps_required int;
  v_current_stamps int;
begin
  -- 1. Verify PIN
  select id into v_pin_record_id
  from staff_pins
  where merchant_id = p_merchant_id and pin_code = p_pin_attempt
  limit 1;

  if v_pin_record_id is null then
    return json_build_object('success', false, 'message', 'Invalid PIN');
  end if;

  -- 2. Find or Create Card
  insert into customer_cards (merchant_id, customer_device_id)
  values (p_merchant_id, p_customer_device_id)
  on conflict (merchant_id, customer_device_id) do nothing;

  select id, stamps_current into v_card_id, v_current_stamps
  from customer_cards
  where merchant_id = p_merchant_id and customer_device_id = p_customer_device_id;

  -- 3. Get Rule
  select stamps_required into v_stamps_required 
  from reward_rules where merchant_id = p_merchant_id limit 1;

  -- 4. Add Stamp
  update customer_cards
  set stamps_current = stamps_current + 1,
      stamps_lifetime = stamps_lifetime + 1,
      last_visit_at = now()
  where id = v_card_id;

  -- 5. Log Transaction
  insert into transactions (card_id, merchant_id, type, staff_pin_used_id)
  values (v_card_id, p_merchant_id, 'stamp', v_pin_record_id);

  return json_build_object(
    'success', true, 
    'new_balance', v_current_stamps + 1,
    'reward_earned', (v_current_stamps + 1) >= v_stamps_required
  );
end;
$$;

-- 7. STORAGE BUCKETS
-- We assume a bucket named 'logos' exists. If not, it should be created via Dashboard or SQL.
-- The following SQL can be used to create the bucket and policies:
/*
insert into storage.buckets (id, name, public) values ('logos', 'logos', true);

create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'logos' );

create policy "Authenticated users can upload logos"
  on storage.objects for insert
  with check ( bucket_id = 'logos' and auth.role() = 'authenticated' );

create policy "Users can update their own logos"
  on storage.objects for update
  with check ( bucket_id = 'logos' and auth.uid()::text = (storage.foldername(name))[1] );

create policy "Users can delete their own logos"
  on storage.objects for delete
  using ( bucket_id = 'logos' and auth.uid()::text = (storage.foldername(name))[1] );
*/
