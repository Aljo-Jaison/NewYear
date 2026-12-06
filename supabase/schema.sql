-- Because of You — Supabase Postgres & Storage Setup
-- Run this once in your Supabase Dashboard -> SQL Editor

-- 1. Helper to read custom x-device-id header for passwordless per-device ownership
create or replace function public.request_device_id()
returns text
language sql
stable
as $$
  select coalesce(
    current_setting('request.headers', true)::json->>'x-device-id',
    ''
  );
$$;

-- 2. Keepsake letters table
create table if not exists public.letters (
  slug text primary key,
  device_id text not null,
  owner_id uuid references auth.users(id) on delete set null,
  owner_email text,
  status text not null default 'Draft' check (status in ('Published', 'Draft')),
  recipient_data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists letters_device_id_idx on public.letters (device_id);
create index if not exists letters_owner_id_idx on public.letters (owner_id);

-- Explicit table & function grants for anon / publishable key + authenticated roles
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.letters to anon, authenticated;
grant execute on function public.request_device_id() to anon, authenticated;

alter table public.letters enable row level security;

-- Read policy: anyone can view Published keepsakes by slug; drafts belong strictly to their creator device or signed-in owner
drop policy if exists "Public can read published or own letters" on public.letters;
create policy "Public can read published or own letters"
on public.letters
for select
using (
  status = 'Published'
  or device_id = public.request_device_id()
  or (auth.uid() is not null and owner_id = auth.uid())
);

-- Insert policy: creator writes under their own device_id or signed-in user id
drop policy if exists "Creators can insert own letters" on public.letters;
create policy "Creators can insert own letters"
on public.letters
for insert
with check (
  device_id = public.request_device_id()
  or (auth.uid() is not null and owner_id = auth.uid())
);

-- Update policy: creators can edit/update their own published or draft letters
drop policy if exists "Creators can update own letters" on public.letters;
create policy "Creators can update own letters"
on public.letters
for update
using (
  device_id = public.request_device_id()
  or (auth.uid() is not null and owner_id = auth.uid())
)
with check (
  device_id = public.request_device_id()
  or (auth.uid() is not null and owner_id = auth.uid())
);

-- Delete policy: creators can remove their own letters/recipients
drop policy if exists "Creators can delete own letters" on public.letters;
create policy "Creators can delete own letters"
on public.letters
for delete
using (
  device_id = public.request_device_id()
  or (auth.uid() is not null and owner_id = auth.uid())
);

-- 3. Claim anonymous device letters when user signs in via Email Magic Link
create or replace function public.claim_device_letters(p_device_id text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  claimed_count integer;
begin
  if auth.uid() is null or coalesce(p_device_id, '') = '' then
    return 0;
  end if;

  update public.letters
  set
    owner_id = auth.uid(),
    owner_email = coalesce(auth.jwt()->>'email', owner_email),
    updated_at = now()
  where device_id = p_device_id
    and owner_id is null;

  get diagnostics claimed_count = row_count;
  return claimed_count;
end;
$$;

grant execute on function public.claim_device_letters(text) to authenticated;

-- 4. Public Storage Bucket for keepsake photos (Polaroids, Film Strip, Hero Memory)
insert into storage.buckets (id, name, public)
values ('keepsake-photos', 'keepsake-photos', true)
on conflict (id) do nothing;

drop policy if exists "Public can view keepsake photos" on storage.objects;
create policy "Public can view keepsake photos"
on storage.objects
for select
using (bucket_id = 'keepsake-photos');

drop policy if exists "Anyone can upload keepsake photos" on storage.objects;
create policy "Anyone can upload keepsake photos"
on storage.objects
for insert
with check (bucket_id = 'keepsake-photos');
