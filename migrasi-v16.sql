-- Jalankan sekali di Supabase (SQL Editor). Aman diulang dan tidak menghapus data.
alter table public.paket add column if not exists token_terbit boolean not null default false;

create or replace function public.token_jadwal()
returns table(nama text, mulai timestamptz, token text)
language sql stable security definer set search_path = public as $$
  select p.nama::text, p.mulai::timestamptz,
         case when now() >= p.mulai then p.masuk::text end
  from public.paket p where p.token_terbit
$$;
grant execute on function public.token_jadwal() to authenticated;

create table if not exists public.event (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  mulai timestamptz not null,
  lokasi text default '',
  deskripsi text default '',
  dibuat timestamptz default now()
);
alter table public.event enable row level security;
drop policy if exists event_baca on public.event;
create policy event_baca on public.event for select to authenticated using (true);
drop policy if exists event_kelola on public.event;
create policy event_kelola on public.event for all to authenticated
  using (exists (select 1 from public.profiles w where w.id = auth.uid() and w.peran <> 'siswa'))
  with check (exists (select 1 from public.profiles w where w.id = auth.uid() and w.peran <> 'siswa'));

-- Perbaikan izin tabel event (galat "permission denied")
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.event to authenticated;
