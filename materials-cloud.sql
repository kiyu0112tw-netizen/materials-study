-- Materials Study: separate from thermo_study_devices.
-- Run once in the existing Supabase project SQL Editor.
begin;
create table if not exists public.materials_study_devices (
  user_id uuid not null references auth.users(id) on delete cascade,
  device_id uuid not null,
  snapshot jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, device_id),
  constraint materials_snapshot_object check (jsonb_typeof(snapshot) = 'object')
);
alter table public.materials_study_devices enable row level security;
revoke all on public.materials_study_devices from anon;
revoke all on public.materials_study_devices from public;
grant select, insert, update on public.materials_study_devices to authenticated;
drop policy if exists "materials_select_own" on public.materials_study_devices;
create policy "materials_select_own" on public.materials_study_devices for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "materials_insert_own" on public.materials_study_devices;
create policy "materials_insert_own" on public.materials_study_devices for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "materials_update_own" on public.materials_study_devices;
create policy "materials_update_own" on public.materials_study_devices for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
commit;
