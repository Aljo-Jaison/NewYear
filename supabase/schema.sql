-- Because of You — Hardened Supabase Postgres & Storage Setup
-- Run this in your Supabase Dashboard -> SQL Editor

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
  updated_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '30 days')
);

alter table public.letters
  add column if not exists expires_at timestamptz not null default (now() + interval '30 days');

create index if not exists letters_device_id_idx on public.letters (device_id);
create index if not exists letters_owner_id_idx on public.letters (owner_id);
create index if not exists letters_expires_at_idx on public.letters (expires_at);

-- Explicit table & function grants for anon / publishable key + authenticated roles
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.letters to anon, authenticated;
grant execute on function public.request_device_id() to anon, authenticated;

alter table public.letters enable row level security;

-- Read policy: ONLY creator device or signed-in owner can list/read their own rows directly
-- (Public recipients fetch single published letters via get_published_letter(p_slug) below, preventing slug scraping or email/device_id leaks)
drop policy if exists "Public can read published or own letters" on public.letters;
drop policy if exists "Creators can read own letters" on public.letters;
create policy "Creators can read own letters"
on public.letters
for select
using (
  expires_at > now()
  and (
    (length(public.request_device_id()) >= 16 and device_id = public.request_device_id())
    or (auth.uid() is not null and owner_id = auth.uid())
  )
);

-- Insert policy: creator writes under their own non-empty device_id or signed-in user id
drop policy if exists "Creators can insert own letters" on public.letters;
create policy "Creators can insert own letters"
on public.letters
for insert
with check (
  (length(public.request_device_id()) >= 16 and device_id = public.request_device_id())
  or (auth.uid() is not null and owner_id = auth.uid())
);

-- Update policy: creators can edit/update their own published or draft letters
drop policy if exists "Creators can update own letters" on public.letters;
create policy "Creators can update own letters"
on public.letters
for update
using (
  (length(public.request_device_id()) >= 16 and device_id = public.request_device_id())
  or (auth.uid() is not null and owner_id = auth.uid())
)
with check (
  (length(public.request_device_id()) >= 16 and device_id = public.request_device_id())
  or (auth.uid() is not null and owner_id = auth.uid())
);

-- Delete policy: creators can remove their own letters/recipients
drop policy if exists "Creators can delete own letters" on public.letters;
create policy "Creators can delete own letters"
on public.letters
for delete
using (
  (length(public.request_device_id()) >= 16 and device_id = public.request_device_id())
  or (auth.uid() is not null and owner_id = auth.uid())
);

-- 3. Public single-slug lookup RPC (returns ONLY slug + recipient_data for Published letters; zero metadata leakage)
create or replace function public.get_published_letter(p_slug text)
returns table (slug text, recipient_data jsonb)
language sql
security definer
set search_path = public
as $$
  select l.slug, l.recipient_data
  from public.letters l
  where l.slug = p_slug
    and l.status = 'Published'
    and l.expires_at > now()
  limit 1;
$$;

grant execute on function public.get_published_letter(text) to anon, authenticated;

-- 3b. Cleanup expired letters (>30 days) & their orphaned Storage photos
create or replace function public.cleanup_expired_letters()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  deleted_count integer;
begin
  -- Remove Storage objects whose filenames are referenced only by expired letters
  delete from storage.objects o
  using public.letters l
  where o.bucket_id = 'keepsake-photos'
    and l.expires_at <= now()
    and l.recipient_data::text like ('%' || o.name || '%');

  delete from public.letters
  where expires_at <= now();

  get diagnostics deleted_count = row_count;
  return deleted_count;
end;
$$;

-- Schedule daily 03:00 UTC cleanup via pg_cron if extension is enabled
do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.unschedule('cleanup-expired-letters-daily');
    perform cron.schedule(
      'cleanup-expired-letters-daily',
      '0 3 * * *',
      'select public.cleanup_expired_letters();'
    );
  end if;
exception when others then
  -- Ignore if pg_cron isn't enabled on this tier; rows still expire via expires_at > now()
  null;
end $$;

-- 4. Claim anonymous device letters when user signs in via Email Magic Link
create or replace function public.claim_device_letters(p_device_id text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  claimed_count integer;
begin
  if auth.uid() is null or length(coalesce(p_device_id, '')) < 16 then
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

-- 5. Public Storage Bucket for keepsake photos (5 MB max, image MIME types only)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'keepsake-photos',
  'keepsake-photos',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view keepsake photos" on storage.objects;
create policy "Public can view keepsake photos"
on storage.objects
for select
using (bucket_id = 'keepsake-photos');

drop policy if exists "Anyone can upload keepsake photos" on storage.objects;
drop policy if exists "Creators can upload keepsake photos" on storage.objects;
create policy "Creators can upload keepsake photos"
on storage.objects
for insert
with check (
  bucket_id = 'keepsake-photos'
  and length(public.request_device_id()) >= 16
  and (storage.foldername(name))[1] = public.request_device_id()
);
