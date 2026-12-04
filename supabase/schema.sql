-- ════════════════════════════════════════════════════════════════════
--  PILLA · base de datos
--  Cómo usarlo: Supabase → SQL Editor → New query → pega TODO esto → Run
--  Se puede ejecutar varias veces sin romper nada.
-- ════════════════════════════════════════════════════════════════════

-- Preferencias de cada usuario (una fila por persona)
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  accent      text        not null default '#ff3d57',
  follows     jsonb       not null default '{}'::jsonb,  -- tiendas que sigue
  brands      jsonb       not null default '{}'::jsonb,  -- marcas elegidas al empezar
  notif       jsonb       not null default '{"push":true,"start":true,"end":true}'::jsonb,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Productos que vigila con el Francotirador
create table if not exists public.trackers (
  id          bigint generated always as identity primary key,
  user_id     uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  url         text        not null,
  name        text        not null,
  price       numeric(10,2) not null,
  target      numeric(10,2) not null,
  created_at  timestamptz not null default now(),
  unique (user_id, url)
);

-- Búsquedas guardadas ("crear aviso para esta búsqueda")
create table if not exists public.saved_searches (
  id          bigint generated always as identity primary key,
  user_id     uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  query       text        not null,
  created_at  timestamptz not null default now(),
  unique (user_id, query)
);

create index if not exists trackers_user_idx on public.trackers (user_id);
create index if not exists saved_searches_user_idx on public.saved_searches (user_id);

-- ─── Seguridad: cada persona solo puede ver y tocar SUS datos ────────────────
alter table public.profiles       enable row level security;
alter table public.trackers       enable row level security;
alter table public.saved_searches enable row level security;

drop policy if exists "perfil propio" on public.profiles;
create policy "perfil propio" on public.profiles
  for all to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

drop policy if exists "rastreos propios" on public.trackers;
create policy "rastreos propios" on public.trackers
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "busquedas propias" on public.saved_searches;
create policy "busquedas propias" on public.saved_searches
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- ─── Permisos para la app (obligatorio en proyectos creados desde mayo de 2026) ──
-- Supabase ya no abre las tablas nuevas a la app automáticamente.
-- Solo damos acceso a usuarios con sesión; las reglas de arriba limitan cada uno a sus datos.
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles       to authenticated;
grant select, insert, update, delete on public.trackers       to authenticated;
grant select, insert, update, delete on public.saved_searches to authenticated;
grant usage, select on all sequences in schema public to authenticated;
